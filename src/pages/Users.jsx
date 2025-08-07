import React, { useState, useEffect, useMemo } from 'react';
import { Card } from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { InputField, TextareaField, SelectField, CheckboxField, FileUploadField } from '../components/UI/FormFields';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';

const UserForm = ({ user, onSave, onCancel }) => {
  const initialFormState = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    username: '',
    department: 'Sales',
    role: 'agent',
    joinDate: new Date().toISOString().split('T')[0],
    isActive: true,
    profileImage: null
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData({
        ...initialFormState,
        ...user
      });
    } else {
      setFormData(initialFormState);
    }
    setErrors({});
  }, [user]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.username?.trim()) {
      newErrors.username = 'Username is required';
    }
    
    if (!formData.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (file) => {
    try {
      setFormData(prev => ({...prev, profileImage: file}));
      if (errors.profileImage) {
        setErrors(prev => ({ ...prev, profileImage: '' }));
      }
    } catch (error) {
      console.error('Error handling file change:', error);
      setErrors(prev => ({ ...prev, profileImage: 'Error uploading file' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      if (!validateForm()) {
        return;
      }
      
      onSave(formData);
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors(prev => ({ ...prev, submit: 'Error submitting form. Please try again.' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField 
          required 
          label="First Name" 
          id="firstName"
          name="firstName" 
          value={formData.firstName || ''} 
          onChange={handleChange}
          className={errors.firstName ? 'border-red-500' : ''}
        />
        <InputField 
          required 
          label="Last Name" 
          id="lastName"
          name="lastName" 
          value={formData.lastName || ''} 
          onChange={handleChange}
          className={errors.lastName ? 'border-red-500' : ''}
        />
      </div>

      {errors.firstName && (
        <p className="text-red-400 text-sm">{errors.firstName}</p>
      )}
      {errors.lastName && (
        <p className="text-red-400 text-sm">{errors.lastName}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField 
          required 
          label="Email" 
          id="email"
          name="email" 
          type="email" 
          value={formData.email || ''} 
          onChange={handleChange}
          className={errors.email ? 'border-red-500' : ''}
        />
        <InputField 
          required 
          label="Phone" 
          id="phone"
          name="phone" 
          value={formData.phone || ''} 
          onChange={handleChange}
          className={errors.phone ? 'border-red-500' : ''}
        />
      </div>

      {errors.email && (
        <p className="text-red-400 text-sm">{errors.email}</p>
      )}
      {errors.phone && (
        <p className="text-red-400 text-sm">{errors.phone}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField 
          required 
          label="Username" 
          id="username"
          name="username" 
          value={formData.username || ''} 
          onChange={handleChange}
          className={errors.username ? 'border-red-500' : ''}
        />
        <InputField 
          label="Join Date" 
          id="joinDate"
          name="joinDate" 
          type="date" 
          value={formData.joinDate || ''} 
          onChange={handleChange} 
        />
      </div>

      {errors.username && (
        <p className="text-red-400 text-sm">{errors.username}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SelectField 
          required 
          label="Department" 
          id="department"
          name="department" 
          value={formData.department || 'Sales'} 
          onChange={handleChange} 
          options={[
            {value: 'Sales', label: 'Sales'},
            {value: 'Marketing', label: 'Marketing'},
            {value: 'Development', label: 'Development'},
            {value: 'Support', label: 'Support'},
            {value: 'Management', label: 'Management'}
          ]} 
        />
        <SelectField 
          required 
          label="Role" 
          id="role"
          name="role" 
          value={formData.role || 'agent'} 
          onChange={handleChange} 
          options={[
            {value: 'admin', label: 'Admin'},
            {value: 'manager', label: 'Manager'},
            {value: 'agent', label: 'Agent'},
            {value: 'support', label: 'Support'}
          ]} 
        />
      </div>

      <FileUploadField 
        label="Profile Image" 
        name="profileImage" 
        value={formData.profileImage} 
        onChange={handleFileChange} 
      />

      {errors.profileImage && (
        <p className="text-red-400 text-sm">{errors.profileImage}</p>
      )}

      <div className="flex items-center space-x-2">
        <input 
          type="checkbox" 
          id="isActive" 
          name="isActive" 
          checked={formData.isActive || false} 
          onChange={handleChange} 
          className="rounded border-gray-600 bg-gray-800 text-indigo-500 focus:ring-indigo-500"
        />
        <label htmlFor="isActive" className="text-sm text-gray-300">
          Active Member
        </label>
      </div>

      {errors.submit && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
          {errors.submit}
        </div>
      )}

      <div className="flex justify-end gap-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Save User
        </Button>
      </div>
    </form>
  );
};

const Users = () => {
  const { users, setUsers } = useData();
  const [successMessage, setSuccessMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Static demo data
  const mockData = useMemo(() => [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 98765 43210',
      username: 'johndoe',
      department: 'Sales',
      role: 'manager',
      joinDate: '2023-01-15',
      isActive: true,
      createdAt: Date.now() - 86400000 // 1 day ago
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      fullName: 'Jane Smith',
      email: 'jane.smith@example.com',
      phone: '+91 98765 43211',
      username: 'janesmith',
      department: 'Marketing',
      role: 'agent',
      joinDate: '2023-02-20',
      isActive: true,
      createdAt: Date.now() - 172800000 // 2 days ago
    },
    {
      id: 3,
      firstName: 'Mike',
      lastName: 'Johnson',
      fullName: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      phone: '+91 98765 43212',
      username: 'mikejohnson',
      department: 'Development',
      role: 'admin',
      joinDate: '2023-03-10',
      isActive: false,
      createdAt: Date.now() - 259200000 // 3 days ago
    },
    {
      id: 4,
      firstName: 'Sarah',
      lastName: 'Wilson',
      fullName: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      phone: '+91 98765 43213',
      username: 'sarahwilson',
      department: 'Support',
      role: 'support',
      joinDate: '2023-04-05',
      isActive: true,
      createdAt: Date.now() - 345600000 // 4 days ago
    }
  ], []);

  useEffect(() => {
    // Initialize with mock data if no users exist
    if (users.length === 0) {
      setUsers(mockData);
    }
  }, [users.length, setUsers, mockData]);

  const handleAdd = (data) => {
    const newUser = {
      ...data,
      id: Date.now(),
      createdAt: Date.now(),
      fullName: `${data.firstName} ${data.lastName}`,
      profileImage: data.profileImage instanceof File ? URL.createObjectURL(data.profileImage) : data.profileImage
    };
    const updatedUsers = [newUser, ...users];
    setUsers(updatedUsers);
    
    setSuccessMessage('User added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleUpdate = (id, data) => {
    const updatedUsers = users.map(item => 
      item.id === id ? {
        ...data,
        id,
        fullName: `${data.firstName} ${data.lastName}`,
        profileImage: data.profileImage instanceof File ? URL.createObjectURL(data.profileImage) : data.profileImage
      } : item
    );
    setUsers(updatedUsers);
    
    setSuccessMessage('User updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDelete = (id) => {
    const updatedUsers = users.filter(item => item.id !== id);
    setUsers(updatedUsers);
    
    setSuccessMessage('User deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const openModalForEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const openModalForAdd = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleAddUser = (userData) => {
    handleAdd(userData);
    closeModal();
  };

  const handleUpdateUser = (updatedUser) => {
    handleUpdate(editingUser.id, updatedUser);
    closeModal();
  };

  const handleDeleteUser = (id) => {
    handleDelete(id);
  };

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return 'bg-red-500/20 text-red-400';
      case 'manager':
        return 'bg-blue-500/20 text-blue-400';
      case 'agent':
        return 'bg-green-500/20 text-green-400';
      case 'support':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Success Messages */}
      {successMessage && (
        <div className="bg-green-900/50 border border-green-500 text-green-200 px-4 py-3 rounded-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          {successMessage}
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">User Management</h1>
        <p className="text-gray-400">Manage your team members and user accounts</p>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Team Members</h2>
          <Button onClick={openModalForAdd} variant="primary">
            <Plus size={18} /> Add New User
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-gray-700 text-gray-400 uppercase text-xs">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4 hidden sm:table-cell">Contact</th>
                <th className="p-4 hidden md:table-cell">Department</th>
                <th className="p-4 hidden lg:table-cell">Role</th>
                <th className="p-4 hidden xl:table-cell">Join Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {(users || []).map((user, index) => {
                if (!user || typeof user !== 'object') return null;
                const profileImage = user.profileImage || 'https://placehold.co/100x100/1f2937/4b5563?text=U';
                return (
                  <tr key={user.id || index} className="hover:bg-gray-700/50">
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={profileImage} 
                          alt={user.fullName || 'User'} 
                          className="w-12 h-12 rounded-full object-cover" 
                        />
                        <div>
                          <p className="font-semibold text-white">{user.fullName || 'N/A'}</p>
                          <p className="text-sm text-gray-400">@{user.username || 'N/A'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-gray-300 hidden sm:table-cell">
                      <div className="text-sm">
                        <p>{user.email || 'N/A'}</p>
                        <p className="text-gray-400">{user.phone || 'N/A'}</p>
                      </div>
                    </td>
                    <td className="p-4 text-gray-300 capitalize hidden md:table-cell">
                      {user.department || 'N/A'}
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.role)}`}>
                        {user.role || 'N/A'}
                      </span>
                    </td>
                    <td className="p-4 text-gray-300 hidden xl:table-cell">
                      {user.joinDate || 'N/A'}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2 justify-end">
                        <Button variant="secondary" onClick={() => openModalForEdit(user)}>
                          <Edit size={16} />
                        </Button>
                        <Button variant="danger" onClick={() => handleDeleteUser(user.id)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
      
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={editingUser ? "Edit User" : "Add New User"}
      >
        <UserForm 
          user={editingUser} 
          onSave={editingUser ? handleUpdateUser : handleAddUser} 
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
};

export default Users; 