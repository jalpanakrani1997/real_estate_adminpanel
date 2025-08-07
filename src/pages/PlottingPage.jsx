import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';

// =================================================================
// Reusable UI Components
// =================================================================

// --- Button Component ---
const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// --- Modal Component ---
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4">
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

// --- Form Field Components ---
const InputField = ({ label, name, value, onChange, type = 'text', required = false }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label} {required && '*'}</label>
    <input
      type={type} id={name} name={name} value={value} onChange={onChange}
      className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-indigo-500 focus:border-indigo-500"
    />
  </div>
);

const TagField = ({ label, name, value, onChange, required = false }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label} {required && '*'}</label>
    <input
      type="text" id={name} name={name} value={Array.isArray(value) ? value.join(', ') : value} onChange={onChange}
      placeholder="e.g., Pool, Gym, Garden"
      className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-indigo-500 focus:border-indigo-500"
    />
    <p className="text-xs text-gray-400 mt-1">Enter values separated by a comma.</p>
  </div>
);

const FileUploadField = ({ label, name, onChange, value, required = false }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-1">{label} {required && '*'}</label>
    <input
      type="file" name={name} onChange={(e) => onChange(e.target.files[0])}
      className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700"
    />
    {typeof value === 'string' && value && (
      <p className="text-xs text-gray-400 mt-1">Current file: {value.split('/').pop()}</p>
    )}
  </div>
);

// =================================================================
// Core Logic Components
// =================================================================

// --- Dynamic Form Component ---
const DataForm = ({ item, onSave, onCancel, modelSchema }) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const initialState = {};
    modelSchema.forEach(field => {
      initialState[field.name] = item ? item[field.name] : (field.type === 'tags' ? [] : '');
    });
    setFormData(initialState);
  }, [item, modelSchema]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const isTagField = modelSchema.find(f => f.name === name)?.type === 'tags';
    setFormData(prev => ({ ...prev, [name]: isTagField ? value.split(',').map(s => s.trim()) : value }));
  };

  const handleFileChange = (file) => {
    setFormData(prev => ({ ...prev, image: file }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {modelSchema.map(field => {
        switch (field.type) {
          case 'file': return <FileUploadField key={field.name} {...field} onChange={handleFileChange} value={formData[field.name]} />;
          case 'tags': return <TagField key={field.name} {...field} value={formData[field.name] || []} onChange={handleChange} />;
          default: return <InputField key={field.name} {...field} value={formData[field.name] || ''} onChange={handleChange} />;
        }
      })}
      <div className="flex justify-end gap-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">Save</Button>
      </div>
    </form>
  );
};

// --- Data Management Grid Component ---
const DataManagementGrid = ({ title, items, onAdd, onUpdate, onDelete, modelSchema }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const openModal = (item = null) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const handleSave = (data) => {
    if (editingItem) {
      onUpdate(editingItem.id, data);
    } else {
      onAdd(data);
    }
    closeModal();
  };
  
  const renderCardContent = (item) => {
    if (modelSchema.some(f => f.name === 'title')) {
      return (<><h5 className="font-bold text-white truncate">{item.title}</h5><p className="text-sm text-gray-400 truncate">{item.subtitle}</p></>);
    } else {
      return (<><h5 className="font-bold text-white truncate">{item.bhkType}</h5><p className="text-sm text-gray-400 truncate">{item.area}</p></>);
    }
  }

  return (
    <div className="bg-gray-800/50 p-6 rounded-lg mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <Button onClick={() => openModal()} variant="primary"><Plus size={16} /> Add New</Button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {items.map((item) => (
          <div key={item.id} className="relative group aspect-[4/5] bg-gray-900 rounded-md overflow-hidden">
            <img src={item.image} alt={item.title || item.bhkType} className="w-full h-2/3 object-cover" />
            <div className="p-3">{renderCardContent(item)}</div>
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button variant="secondary" onClick={() => openModal(item)} className="p-2"><Edit size={16} /></Button>
              <Button variant="danger" onClick={() => onDelete(item.id)} className="p-2"><Trash2 size={16} /></Button>
            </div>
          </div>
        ))}
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? `Edit ${title.slice(0, -1)}` : `Add New ${title.slice(0, -1)}`}>
        <DataForm item={editingItem} onSave={handleSave} onCancel={closeModal} modelSchema={modelSchema} />
      </Modal>
    </div>
  );
};

// =================================================================
// Main Page Component
// =================================================================

// --- Sample Data ---
const initialPlottings = [
    { id: 1, image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', title: 'Greenville Estates', subtitle: 'Luxury plots with scenic views' },
    { id: 2, image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', title: 'Sunset Meadows', subtitle: 'Peaceful residential plots' }
];
const initialPlottingFlorals = [
    { id: 1, image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', bhkType: '3 BHK Villa', area: '2400 sq. ft.', facilities: ['Swimming Pool', 'Gym', 'Clubhouse', '24/7 Security'] },
    { id: 2, image: 'https://images.pexels.com/photos/221540/pexels-photo-221540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', bhkType: '4 BHK Duplex', area: '3200 sq. ft.', facilities: ['Private Garden', 'Jacuzzi', 'Modular Kitchen'] }
];

// --- Schemas for Dynamic Form ---
const plottingModelSchema = [
  { name: 'title', label: 'Title', type: 'text', required: true }, { name: 'subtitle', label: 'Subtitle', type: 'text', required: true }, { name: 'image', label: 'Image', type: 'file', required: true }
];
const plottingFloralModelSchema = [
  { name: 'bhkType', label: 'BHK Type', type: 'text', required: true }, { name: 'area', label: 'Area', type: 'text', required: true }, { name: 'facilities', label: 'Facilities', type: 'tags', required: true }, { name: 'image', label: 'Image', type: 'file', required: true }
];

const PlottingPage = () => {
    const [plottings, setPlottings] = useState(initialPlottings);
    const [plottingFlorals, setPlottingFlorals] = useState(initialPlottingFlorals);

    const processImage = (image) => (image instanceof File ? URL.createObjectURL(image) : image);

    const handleAddPlotting = (data) => setPlottings([ { ...data, id: Date.now(), image: processImage(data.image) }, ...plottings]);
    const handleUpdatePlotting = (id, data) => setPlottings(plottings.map(item => item.id === id ? { ...item, ...data, image: processImage(data.image) } : item));
    const handleDeletePlotting = (id) => setPlottings(plottings.filter(item => item.id !== id));

    const handleAddFloral = (data) => setPlottingFlorals([{ ...data, id: Date.now(), image: processImage(data.image) }, ...plottingFlorals]);
    const handleUpdateFloral = (id, data) => setPlottingFlorals(plottingFlorals.map(item => item.id === id ? { ...item, ...data, image: processImage(data.image) } : item));
    const handleDeleteFloral = (id) => setPlottingFlorals(plottingFlorals.filter(item => item.id !== id));

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-white mb-2">Property Management</h1>
            <p className="text-gray-400 mb-8">Manage your plots and floral properties.</p>
            
            <DataManagementGrid 
                title="Available Plots"
                items={plottings}
                onAdd={handleAddPlotting}
                onUpdate={handleUpdatePlotting}
                onDelete={handleDeletePlotting}
                modelSchema={plottingModelSchema}
            />

            <DataManagementGrid 
                title="Featured Homes (Florals)"
                items={plottingFlorals}
                onAdd={handleAddFloral}
                onUpdate={handleUpdateFloral}
                onDelete={handleDeleteFloral}
                modelSchema={plottingFloralModelSchema}
            />
        </div>
    );
};

export default PlottingPage;