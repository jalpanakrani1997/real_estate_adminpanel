import React, { useState, useEffect, useMemo } from 'react';
import { Card } from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { InputField, TextareaField, SelectField, FileUploadField } from '../components/UI/FormFields';
import { Plus, Edit, Trash2, FileText, Image as ImageIcon, Video, File } from 'lucide-react';
import { useData } from '../context/DataContext';

const imageModelSchema = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'subtitle', label: 'Subtitle', type: 'text', required: false },
  { name: 'description', label: 'Description', type: 'textarea', required: false },
  { name: 'category', label: 'Category', type: 'select', required: true, options: [
    { value: 'media-gallery', label: 'Media Gallery' },
    { value: 'about-slider', label: 'About Slider' },
    { value: 'about-gallery', label: 'About Gallery' },
    { value: 'home-slider', label: 'Home Slider' }
  ] },
  { name: 'image', label: 'Image', type: 'file', required: true }
];

const ImageForm = ({ image, onSave, onCancel, modelSchema }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const initialState = {};
    modelSchema.forEach(field => {
      initialState[field.name] = image ? image[field.name] : '';
    });
    setFormData(initialState);
    setErrors({});
  }, [image, modelSchema]);

  const validateForm = () => {
    const newErrors = {};
    modelSchema.forEach(field => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (file) => {
    setFormData(prev => ({ ...prev, image: file }));
    if (errors.image) {
      setErrors(prev => ({ ...prev, image: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {modelSchema.map(field => {
        if (field.type === 'text') {
          return (
            <InputField
              key={field.name}
              label={field.label}
              id={field.name}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={handleChange}
              required={field.required}
              className={errors[field.name] ? 'border-red-500' : ''}
            />
          );
        }
        if (field.type === 'textarea') {
          return (
            <TextareaField
              key={field.name}
              label={field.label}
              id={field.name}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={handleChange}
              rows="3"
              className={errors[field.name] ? 'border-red-500' : ''}
            />
          );
        }
        if (field.type === 'select') {
          return (
            <SelectField
              key={field.name}
              label={field.label}
              id={field.name}
              name={field.name}
              value={formData[field.name] || field.options[0].value}
              onChange={handleChange}
              options={field.options}
              required={field.required}
            />
          );
        }
        if (field.type === 'file') {
          return (
            <FileUploadField
              key={field.name}
              label={field.label}
              name={field.name}
              value={formData[field.name]}
              onChange={handleFileChange}
              required={field.required}
            />
          );
        }
        return null;
      })}
      {Object.keys(errors).map(key => errors[key] && (
        <p key={key} className="text-red-400 text-sm">{errors[key]}</p>
      ))}
      <div className="flex justify-end gap-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">Save Image</Button>
      </div>
    </form>
  );
};

const Media = () => {
  const { media, setMedia } = useData();
  const [successMessage, setSuccessMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState(null);

  // Static demo data
  const mockData = useMemo(() => [
    { 
      id: 1, 
      title: 'Sunset Heights Gallery', 
      type: 'image',
      size: '2.4 MB',
      uploadDate: '2024-01-15',
      category: 'media-gallery',
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=500',
      createdAt: Date.now() - 3600000 // 1 hour ago
    },
    { 
      id: 2, 
      title: 'Property Virtual Tour', 
      type: 'video',
      size: '15.7 MB',
      uploadDate: '2024-01-14',
      category: 'media-gallery',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=500',
      createdAt: Date.now() - 7200000 // 2 hours ago
    },
    { 
      id: 3, 
      title: 'Brochure PDF', 
      type: 'document',
      size: '3.2 MB',
      uploadDate: '2024-01-13',
      category: 'media-gallery',
      image: 'https://images.unsplash.com/photo-1596205252569-bce681342e47?w=500',
      createdAt: Date.now() - 86400000 // 1 day ago
    },
    { 
      id: 4, 
      title: 'Team Photo', 
      type: 'image',
      size: '1.8 MB',
      uploadDate: '2024-01-12',
      category: 'media-gallery',
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=500',
      createdAt: Date.now() - 172800000 // 2 days ago
    },
  ], []);

  useEffect(() => {
    // Initialize with mock data if no media exist
    if (media.length === 0) {
      setMedia(mockData);
    }
  }, [media.length, setMedia, mockData]);

  const handleAdd = (data) => {
    const newMedia = {
      ...data,
      id: Date.now(),
      createdAt: Date.now(),
      image: (typeof window !== 'undefined' && window.File && data.image instanceof window.File)
        ? URL.createObjectURL(data.image)
        : data.image
    };
    const updatedMedia = [newMedia, ...media];
    setMedia(updatedMedia);
    
    setSuccessMessage('Media added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleUpdate = (id, data) => {
    const updatedMedia = media.map(item => 
      item.id === id ? {
        ...data,
        id,
        image: (typeof window !== 'undefined' && window.File && data.image instanceof window.File)
          ? URL.createObjectURL(data.image)
          : data.image
      } : item
    );
    setMedia(updatedMedia);
    
    setSuccessMessage('Media updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDelete = (id) => {
    const updatedMedia = media.filter(item => item.id !== id);
    setMedia(updatedMedia);
    
    setSuccessMessage('Media deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const openModalForEdit = (image) => {
    setEditingImage(image);
    setIsModalOpen(true);
  };

  const openModalForAdd = () => {
    setEditingImage(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingImage(null);
  };

  const handleAddImage = (imageData) => {
    handleAdd(imageData);
    closeModal();
  };

  const handleUpdateImage = (updatedImage) => {
    handleUpdate(editingImage.id, updatedImage);
    closeModal();
  };

  const handleDeleteImage = (id) => {
    handleDelete(id);
  };

  const getFileIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'image':
        return <ImageIcon size={20} className="text-blue-400" />;
      case 'video':
        return <Video size={20} className="text-red-400" />;
      case 'document':
        return <FileText size={20} className="text-green-400" />;
      default:
        return <File size={20} className="text-gray-400" />;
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
        <h1 className="text-3xl font-bold text-white mb-2">Media Management</h1>
        <p className="text-gray-400">Manage your media files, images, and documents</p>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Media Library</h2>
          <Button onClick={openModalForAdd} variant="primary">
            <Plus size={18} /> Add New Media
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(media || []).map((item, index) => {
            if (!item || typeof item !== 'object') return null;
            const imageUrl = item.image || 'https://placehold.co/300x200/1f2937/4b5563?text=No+Image';
            return (
              <div key={item.id || index} className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700/50 transition-colors">
                <div className="relative">
                  <img 
                    src={imageUrl} 
                    alt={item.title || 'Media Item'} 
                    className="w-full h-48 object-cover" 
                  />
                  <div className="absolute top-2 right-2">
                    {getFileIcon(item.type)}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {item.title || 'Untitled Media'}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
                    <span>{item.size || 'N/A'}</span>
                    <span>{item.uploadDate || 'N/A'}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => openModalForEdit(item)} className="flex-1">
                      <Edit size={16} />
                    </Button>
                    <Button variant="danger" onClick={() => handleDeleteImage(item.id)} className="flex-1">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={editingImage ? "Edit Media" : "Add New Media"}
      >
        <ImageForm 
          image={editingImage} 
          onSave={editingImage ? handleUpdateImage : handleAddImage} 
          onCancel={closeModal}
          modelSchema={imageModelSchema}
        />
      </Modal>
    </div>
  );
};

export default Media; 