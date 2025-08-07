import React, { useState, useEffect, useMemo } from 'react';
import { Card } from '../components/UI/Card';
import { Mail, Phone, Calendar, Clock, Download } from 'lucide-react';
import { useData } from '../context/DataContext';

const Contacts = () => {
  const { contacts, setContacts } = useData();
  const [successMessage, setSuccessMessage] = useState('');

  // Static demo data
  const mockData = useMemo(() => [
    { 
      id: 1, 
      fullName: 'Rahul Sharma', 
      email: 'rahul@example.com', 
      phone: '+91 98765 43210',
      natureOfEnquiry: 'Property Inquiry',
      createdAt: Date.now() - 3600000, // 1 hour ago
      status: 'New'
    },
    { 
      id: 2, 
      fullName: 'Priya Patel', 
      email: 'priya@example.com', 
      phone: '+91 98765 43211',
      natureOfEnquiry: 'Brochure Request',
      createdAt: Date.now() - 7200000, // 2 hours ago
      status: 'Contacted'
    },
    { 
      id: 3, 
      fullName: 'Amit Kumar', 
      email: 'amit@example.com', 
      phone: '+91 98765 43212',
      natureOfEnquiry: 'Site Visit Request',
      createdAt: Date.now() - 86400000, // 1 day ago
      status: 'Scheduled'
    },
    { 
      id: 4, 
      fullName: 'Neha Singh', 
      email: 'neha@example.com', 
      phone: '+91 98765 43213',
      natureOfEnquiry: 'Price Inquiry',
      createdAt: Date.now() - 172800000, // 2 days ago
      status: 'Follow Up'
    },
  ], []);

  useEffect(() => {
    // Initialize with mock data if no contacts exist
    if (contacts.length === 0) {
      setContacts(mockData);
    }
  }, [contacts.length, setContacts, mockData]);

  const handleDeleteContact = (id) => {
    const updatedContacts = contacts.filter(contact => contact.id !== id);
    setContacts(updatedContacts);
    
    setSuccessMessage('Contact deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const exportToExcel = () => {
    try {
      // Create CSV content
      const headers = ['Name', 'Email', 'Phone', 'Enquiry Type', 'Date', 'Time', 'Status'];
      const csvContent = [
        headers.join(','),
        ...contacts.map(contact => [
          `"${contact.fullName || contact.name || ''}"`,
          `"${contact.email || ''}"`,
          `"${contact.phone || ''}"`,
          `"${contact.natureOfEnquiry || contact.enquiry || ''}"`,
          `"${formatDate(contact.createdAt || contact.date)}"`,
          `"${formatTime(contact.createdAt || contact.date)}"`,
          `"${contact.status || ''}"`
        ].join(','))
      ].join('\n');

      // Create and download file
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `contacts_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setSuccessMessage('Contacts exported successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error exporting contacts:', error);
      setSuccessMessage('Error exporting contacts. Please try again.');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN');
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'new':
        return 'bg-blue-500/20 text-blue-400';
      case 'contacted':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'scheduled':
        return 'bg-green-500/20 text-green-400';
      case 'follow up':
        return 'bg-purple-500/20 text-purple-400';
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
        <h1 className="text-3xl font-bold text-white mb-2">Contact Management</h1>
        <p className="text-gray-400">Manage and track customer inquiries and contact requests</p>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Contact Inquiries</h2>
          <button 
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          >
            <Download size={18} />
            Export to Excel
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-gray-700 text-gray-400 uppercase text-xs">
              <tr>
                <th className="p-4">Contact</th>
                <th className="p-4 hidden sm:table-cell">Enquiry Type</th>
                <th className="p-4 hidden md:table-cell">Date & Time</th>
                <th className="p-4 hidden lg:table-cell">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {(contacts || []).map((contact, index) => {
                if (!contact || typeof contact !== 'object') return null;
                return (
                  <tr key={contact.id || index} className="hover:bg-gray-700/50">
                    <td className="p-4">
                      <div>
                        <p className="font-semibold text-white">{contact.fullName || contact.name || 'N/A'}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <Mail size={14} />
                            <span>{contact.email || 'N/A'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone size={14} />
                            <span>{contact.phone || 'N/A'}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-gray-300 capitalize hidden sm:table-cell">
                      {contact.natureOfEnquiry || contact.enquiry || 'N/A'}
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{formatDate(contact.createdAt || contact.date)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          <span>{formatTime(contact.createdAt || contact.date)}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(contact.status)}`}>
                        {contact.status || 'N/A'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2 justify-end">
                        <button 
                          onClick={() => handleDeleteContact(contact.id)}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-sm rounded transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Contacts; 