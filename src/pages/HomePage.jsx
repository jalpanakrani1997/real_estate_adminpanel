import React, { useState } from 'react';
import { Card } from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { InputField, FileUploadField } from '../components/UI/FormFields';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';

const ImageForm = ({ image, onSave, onCancel, modelSchema }) => {
  const [formData, setFormData] = useState({ 
    title: '', 
    subtitle: '', 
    description: '', 
    image: null,
    category: 'home-slider'
  });
  const [errors, setErrors] = useState({});

  useState(() => {
    if (image) {
      setFormData({
        title: image.title || '',
        subtitle: image.subtitle || '',
        description: image.description || '',
        image: image.image || null,
        category: image.category || 'home-slider'
      });
    } else {
      setFormData({
        title: '',
        subtitle: '',
        description: '',
        image: null,
        category: 'home-slider'
      });
    }
    setErrors({});
  }, [image]);

  const validateForm = () => {
    const newErrors = {};
    
    if (modelSchema.includes('title') && !formData.title?.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.image) {
      newErrors.image = 'Image is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    setFormData(prev => ({...prev, [name]: value}));
  };

  const handleFileChange = (file) => {
    try {
      setFormData(prev => ({...prev, image: file}));
      if (errors.image) {
        setErrors(prev => ({ ...prev, image: '' }));
      }
    } catch (error) {
      console.error('Error handling file change:', error);
      setErrors(prev => ({ ...prev, image: 'Error uploading file' }));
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
    <form onSubmit={handleSubmit} className="space-y-4">
      {modelSchema.includes('title') && (
        <InputField 
          required 
          label="Title" 
          id="title"
          name="title" 
          value={formData.title || ''} 
          onChange={handleChange}
          className={errors.title ? 'border-red-500' : ''}
        />
      )}
      {errors.title && (
        <p className="text-red-400 text-sm">{errors.title}</p>
      )}
      
      {modelSchema.includes('subtitle') && (
        <InputField 
          label="Subtitle" 
          id="subtitle"
          name="subtitle" 
          value={formData.subtitle || ''} 
          onChange={handleChange} 
        />
      )}
      
      {modelSchema.includes('description') && (
        <InputField 
          label="Description" 
          id="description"
          name="description" 
          value={formData.description || ''} 
          onChange={handleChange} 
        />
      )}
      
      <FileUploadField 
        label="Image" 
        name="image" 
        value={formData.image?.path || formData.image} 
        onChange={handleFileChange} 
      />
      
      {errors.image && (
        <p className="text-red-400 text-sm">{errors.image}</p>
      )}
      
      {errors.submit && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
          {errors.submit}
        </div>
      )}
      
      <div className="flex justify-end gap-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Save Image
        </Button>
      </div>
    </form>
  );
};

const ImageManagementGrid = ({ title, images, onAdd, onUpdate, onDelete, modelSchema }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  
  const openModal = (img = null) => {
    setEditingImage(img);
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setEditingImage(null);
    setIsModalOpen(false);
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <Button onClick={() => openModal()} variant="primary">
          <Plus size={16}/> Add New
        </Button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {(images || []).map((img, index) => {
          if (!img || typeof img !== 'object') return null;
          const imageUrl = img.image || 'https://placehold.co/150x150/1f2937/4b5563?text=No+Image';
          return (
            <div key={img.id || index} className="relative group aspect-square">
              <img 
                src={imageUrl} 
                alt={img.title || 'Gallery Image'} 
                className="w-full h-full object-cover rounded-md" 
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button variant="secondary" onClick={() => openModal(img)} className="p-2">
                  <Edit size={16}/>
                </Button>
                <Button variant="danger" onClick={() => onDelete(img.id)} className="p-2">
                  <Trash2 size={16}/>
                </Button>
              </div>
            </div>
          );
        })}
      </div>
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={editingImage ? "Edit Image" : "Add New Image"}
      >
        <ImageForm 
          image={editingImage} 
          modelSchema={modelSchema} 
          onSave={(data) => {
            if (editingImage) {
              onUpdate(editingImage.id, data);
            } else {
              onAdd(data);
            }
            closeModal();
          }} 
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
};

const HomePage = () => {
  const { homeContent, setHomeContent } = useData();
  const [successMessage, setSuccessMessage] = useState('');

  // Only home-slider items
  const homeSliders = homeContent.filter(item => item.category === 'home-slider');

  const handleAdd = (data) => {
    const newSlider = {
      ...data,
      id: Date.now(),
      image: data.image instanceof File ? URL.createObjectURL(data.image) : data.image,
      category: 'home-slider',
      createdAt: Date.now()
    };
    setHomeContent([newSlider, ...homeContent]);
    setSuccessMessage('Slider added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleUpdate = (id, data) => {
    const updated = homeContent.map(item =>
      item.id === id ? { ...item, ...data, id, image: data.image instanceof File ? URL.createObjectURL(data.image) : data.image, category: 'home-slider' } : item
    );
    setHomeContent(updated);
    setSuccessMessage('Slider updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDelete = (id) => {
    const updated = homeContent.filter(item => item.id !== id);
    setHomeContent(updated);
    setSuccessMessage('Slider deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="space-y-6">
      {successMessage && (
        <div className="bg-green-900/50 border border-green-500 text-green-200 px-4 py-3 rounded-lg flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          {successMessage}
        </div>
      )}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Home Page Management</h1>
        <p className="text-gray-400">Manage your home page sliders and content</p>
      </div>
      <Card>
        <ImageManagementGrid 
          title="Home Page Sliders" 
          images={homeSliders} 
          onAdd={handleAdd} 
          onUpdate={handleUpdate} 
          onDelete={handleDelete} 
          modelSchema={['title', 'image']} 
        />
      </Card>
    </div>
  );
};

export default HomePage; 