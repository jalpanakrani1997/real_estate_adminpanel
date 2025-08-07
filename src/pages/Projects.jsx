import React, { useState, useEffect, useMemo } from 'react';
import { Card } from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { InputField, TextareaField, SelectField, CheckboxField, FileUploadField } from '../components/UI/FormFields';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';

const ProjectForm = ({ project, onSave, onCancel }) => {
    const initialFormState = {
        companyName: '',
        description: '',
        details: { overview: '', projectsCount: 0, ongoingCount: 0, rating: 0 },
        establishedYear: new Date().getFullYear(),
        imageUrl: null,
        status: 'under construction',
        location: 'satellite',
        properties: '',
        brochureUrl: null,
        priceRange: { min: 0, max: 0 },
        superArea: { min: 0, max: 0 },
        carpetArea: { min: 0, max: 0 },
        propertyType: '1 BHK',
        floorsRequired: 'All Floors',
        projectTimeline: 'Any Timeline',
        suggestion: '',
        screenshots: [],
        projectCategory: 'Residential',
        amenities: { parking: false, garden: false, swimmingPool: false },
    };

    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});
    
    useEffect(() => {
        if (project) {
            setFormData({
                ...initialFormState,
                ...project,
                details: { ...initialFormState.details, ...project.details },
                priceRange: { ...initialFormState.priceRange, ...project.priceRange },
                superArea: { ...initialFormState.superArea, ...project.superArea },
                carpetArea: { ...initialFormState.carpetArea, ...project.carpetArea },
                amenities: { ...initialFormState.amenities, ...project.amenities },
            });
        } else {
            setFormData(initialFormState);
        }
        setErrors({});
    }, [project]);

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.companyName?.trim()) {
            newErrors.companyName = 'Company name is required';
        }
        
        if (!formData.description?.trim()) {
            newErrors.description = 'Description is required';
        }
        
        const minPrice = parseInt(formData.priceRange?.min) || 0;
        const maxPrice = parseInt(formData.priceRange?.max) || 0;
        
        if (minPrice <= 0 || maxPrice <= 0) {
            newErrors.priceRange = 'Price range must be greater than 0';
        }
        
        if (minPrice > maxPrice) {
            newErrors.priceRange = 'Minimum price cannot be greater than maximum price';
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
        
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({ 
                ...prev, 
                [parent]: { 
                    ...(prev[parent] || {}), 
                    [child]: type === 'checkbox' ? checked : value 
                } 
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
        }
    };
    
    const handleFileChange = (name, file) => {
        try {
            setFormData(prev => ({ ...prev, [name]: file }));
            // Clear file error if exists
            if (errors[name]) {
                setErrors(prev => ({ ...prev, [name]: '' }));
            }
        } catch (error) {
            console.error('Error handling file change:', error);
            setErrors(prev => ({ ...prev, [name]: 'Error uploading file' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        try {
            if (!validateForm()) {
                return;
            }
            
            // Convert form data to proper format with safe parsing
            const submitData = {
                ...formData,
                establishedYear: parseInt(formData.establishedYear) || new Date().getFullYear(),
                details: {
                    ...formData.details,
                    projectsCount: parseInt(formData.details?.projectsCount) || 0,
                    ongoingCount: parseInt(formData.details?.ongoingCount) || 0,
                    rating: parseFloat(formData.details?.rating) || 0
                },
                priceRange: {
                    min: parseInt(formData.priceRange?.min) || 0,
                    max: parseInt(formData.priceRange?.max) || 0
                },
                superArea: {
                    min: parseInt(formData.superArea?.min) || 0,
                    max: parseInt(formData.superArea?.max) || 0
                },
                carpetArea: {
                    min: parseInt(formData.carpetArea?.min) || 0,
                    max: parseInt(formData.carpetArea?.max) || 0
                }
            };
            
            console.log('Submitting project data:', submitData);
            onSave(submitData);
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
                    label="Company Name" 
                    id="companyName"
                    name="companyName" 
                    value={formData.companyName || ''} 
                    onChange={handleChange}
                    className={errors.companyName ? 'border-red-500' : ''}
                />
                <InputField 
                    label="Suggestion" 
                    id="suggestion"
                    name="suggestion" 
                    value={formData.suggestion || ''} 
                    onChange={handleChange} 
                />
            </div>
            
            {errors.companyName && (
                <p className="text-red-400 text-sm">{errors.companyName}</p>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FileUploadField 
                    label="Main Image" 
                    name="imageUrl" 
                    value={formData.imageUrl} 
                    onChange={(file) => handleFileChange('imageUrl', file)} 
                />
                <FileUploadField 
                    label="Brochure" 
                    name="brochureUrl" 
                    value={formData.brochureUrl} 
                    onChange={(file) => handleFileChange('brochureUrl', file)} 
                />
            </div>
            
            <TextareaField 
                required 
                label="Description" 
                id="description"
                name="description" 
                value={formData.description || ''} 
                onChange={handleChange} 
                rows="3"
                className={errors.description ? 'border-red-500' : ''}
            />
            
            {errors.description && (
                <p className="text-red-400 text-sm">{errors.description}</p>
            )}
            
            <fieldset className="border border-gray-600 p-4 rounded-md">
                <legend className="px-2 text-sm font-medium text-gray-300">Project Details</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <InputField 
                        label="Projects Count" 
                        id="projectsCount"
                        name="details.projectsCount" 
                        type="number" 
                        value={formData.details?.projectsCount || 0} 
                        onChange={handleChange} 
                    />
                    <InputField 
                        label="Ongoing Count" 
                        id="ongoingCount"
                        name="details.ongoingCount" 
                        type="number" 
                        value={formData.details?.ongoingCount || 0} 
                        onChange={handleChange} 
                    />
                    <InputField 
                        label="Rating (1-5)" 
                        id="rating"
                        name="details.rating" 
                        type="number" 
                        step="0.1" 
                        min="0" 
                        max="5" 
                        value={formData.details?.rating || 0} 
                        onChange={handleChange} 
                    />
                    <InputField 
                        label="Established Year" 
                        id="establishedYear"
                        name="establishedYear" 
                        type="number" 
                        value={formData.establishedYear || 2024} 
                        onChange={handleChange} 
                    />
                </div>
                <div className="mt-4">
                    <TextareaField 
                        label="Overview" 
                        id="overview"
                        name="details.overview" 
                        value={formData.details?.overview || ''} 
                        onChange={handleChange} 
                        rows="2"
                    />
                </div>
            </fieldset>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SelectField 
                    label="Location" 
                    id="location"
                    name="location" 
                    value={formData.location || 'satellite'} 
                    onChange={handleChange} 
                    options={[
                        'satellite', 'bopal', 'sg highway', 'thaltej', 'navrangpura', 
                        'vastrapur', 'prahladnagar', 'gota', 'chandkheda', 'vasna', 
                        'maninagar', 'paldi', 'naranpura', 'sabarmati', 'ranip', 
                        'isanpur', 'memnagar', 'shahibaug'
                    ].map(l => ({value: l, label: l.charAt(0).toUpperCase() + l.slice(1)}))} 
                />
                <SelectField 
                    label="Status" 
                    id="status"
                    name="status" 
                    value={formData.status || 'under construction'} 
                    onChange={handleChange} 
                    options={[
                        "under construction", "launching soon", "pre-launch", "new", "Resale"
                    ].map(s => ({value: s, label: s.charAt(0).toUpperCase() + s.slice(1)}))} 
                />
            </div>
            
            <fieldset className="border border-gray-600 p-4 rounded-md">
                <legend className="px-2 text-sm font-medium text-gray-300">Price & Area</legend>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <InputField 
                        required 
                        label="Min Price (INR)" 
                        id="minPrice"
                        name="priceRange.min" 
                        type="number" 
                        value={formData.priceRange?.min || 0} 
                        onChange={handleChange} 
                    />
                    <InputField 
                        required 
                        label="Max Price (INR)" 
                        id="maxPrice"
                        name="priceRange.max" 
                        type="number" 
                        value={formData.priceRange?.max || 0} 
                        onChange={handleChange} 
                    />
                    <InputField 
                        label="Min Super Area (sqft)" 
                        id="minSuperArea"
                        name="superArea.min" 
                        type="number" 
                        value={formData.superArea?.min || 0} 
                        onChange={handleChange} 
                    />
                    <InputField 
                        label="Max Super Area (sqft)" 
                        id="maxSuperArea"
                        name="superArea.max" 
                        type="number" 
                        value={formData.superArea?.max || 0} 
                        onChange={handleChange} 
                    />
                </div>
                {errors.priceRange && (
                    <p className="text-red-400 text-sm mt-2">{errors.priceRange}</p>
                )}
            </fieldset>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SelectField 
                    required 
                    label="Property Type" 
                    id="propertyType"
                    name="propertyType" 
                    value={formData.propertyType || '1 BHK'} 
                    onChange={handleChange} 
                    options={['1 BHK', '2 BHK', '3 BHK', '4+ BHK', 'Villa', 'Bungalow', 'Duplex'].map(p => ({value: p, label: p}))} 
                />
                <SelectField 
                    label="Floors" 
                    id="floorsRequired"
                    name="floorsRequired" 
                    value={formData.floorsRequired || 'All Floors'} 
                    onChange={handleChange} 
                    options={['All Floors', 'G+1', 'G+2', 'G+3', 'G+4+'].map(f => ({value: f, label: f}))} 
                />
                <SelectField 
                    label="Project Timeline" 
                    id="projectTimeline"
                    name="projectTimeline" 
                    value={formData.projectTimeline || 'Any Timeline'} 
                    onChange={handleChange} 
                    options={['Any Timeline', 'Ready to Move', 'Just Started', 'Under Construction', 'Launching Soon'].map(t => ({value: t, label: t}))} 
                />
            </div>
            
            <SelectField 
                required 
                label="Project Category" 
                id="projectCategory"
                name="projectCategory" 
                value={formData.projectCategory || 'Residential'} 
                onChange={handleChange} 
                options={[{value: 'Residential', label: 'Residential'}, {value: 'Commercial', label: 'Commercial'}]} 
            />
            
            <fieldset className="border border-gray-600 p-4 rounded-md">
                <legend className="px-2 text-sm font-medium text-gray-300">Amenities</legend>
                <div className="grid grid-cols-3 gap-4">
                    <CheckboxField 
                        label="Parking" 
                        id="parking"
                        name="amenities.parking" 
                        checked={!!formData.amenities?.parking} 
                        onChange={handleChange} 
                    />
                    <CheckboxField 
                        label="Garden" 
                        id="garden"
                        name="amenities.garden" 
                        checked={!!formData.amenities?.garden} 
                        onChange={handleChange} 
                    />
                    <CheckboxField 
                        label="Swimming Pool" 
                        id="swimmingPool"
                        name="amenities.swimmingPool" 
                        checked={!!formData.amenities?.swimmingPool} 
                        onChange={handleChange} 
                    />
                </div>
            </fieldset>
            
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
                    Save Project
                </Button>
            </div>
        </form>
    );
};

const ProjectManagement = ({ projects, onAdd, onUpdate, onDelete }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    
    const openModalForEdit = (project) => {
        setEditingProject(project);
        setIsModalOpen(true);
    };
    
    const openModalForAdd = () => {
        setEditingProject(null);
        setIsModalOpen(true);
    };
    
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingProject(null);
    };

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Manage Projects</h2>
                <Button onClick={openModalForAdd} variant="primary">
                    <Plus size={18} /> Add New Project
                </Button>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b border-gray-700 text-gray-400 uppercase text-xs">
                        <tr>
                            <th className="p-4">Project</th>
                            <th className="p-4 hidden sm:table-cell">Price Range</th>
                            <th className="p-4 hidden md:table-cell">Type</th>
                            <th className="p-4 hidden lg:table-cell">Status</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {(projects || []).map((proj, index) => {
                            if (!proj || typeof proj !== 'object') return null;
                            const imageUrl = proj.imageUrl || 'https://placehold.co/100x70/1f2937/4b5563?text=No+Image';
                            return (
                                <tr key={proj.id || index} className="hover:bg-gray-700/50">
                                    <td className="p-4 flex items-center gap-4">
                                        <img 
                                            src={imageUrl} 
                                            alt={proj.companyName || 'Project Image'} 
                                            className="w-24 h-16 object-cover rounded-md flex-shrink-0" 
                                        />
                                        <div>
                                            <p className="font-semibold text-white">{proj.companyName || 'N/A'}</p>
                                            <p className="text-sm text-gray-400 capitalize">{proj.location || 'N/A'}</p>
                                        </div>
                                    </td>
                                    <td className="p-4 text-white font-mono hidden sm:table-cell">
                                        ₹{Number(proj.priceRange?.min || 0).toLocaleString('en-IN')} - ₹{Number(proj.priceRange?.max || 0).toLocaleString('en-IN')}
                                    </td>
                                    <td className="p-4 text-gray-300 capitalize hidden md:table-cell">
                                        {proj.propertyType || 'N/A'}
                                    </td>
                                    <td className="p-4 hidden lg:table-cell">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${
                                            proj.status === 'new' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                                        }`}>
                                            {proj.status || 'N/A'}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex gap-2 justify-end">
                                            <Button variant="secondary" onClick={() => openModalForEdit(proj)}>
                                                <Edit size={16} />
                                            </Button>
                                            <Button variant="danger" onClick={() => onDelete(proj.id)}>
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
            
            <Modal 
                isOpen={isModalOpen} 
                onClose={closeModal} 
                title={editingProject ? "Edit Project" : "Add New Project"}
            >
                <ProjectForm 
                    project={editingProject} 
                    onSave={(data) => {
                        if (editingProject) {
                            onUpdate(editingProject.id, data);
                        } else {
                            onAdd(data);
                        }
                        closeModal();
                    }} 
                    onCancel={closeModal}
                />
            </Modal>
        </Card>
    );
};

const Projects = () => {
    const { projects, setProjects } = useData();
    const [successMessage, setSuccessMessage] = useState('');

    // Static demo data for initial load
    const mockData = useMemo(() => [
        {
            id: 1,
            companyName: 'Luxury Villa Project',
            location: 'satellite',
            propertyType: 'Villa',
            status: 'under construction',
            priceRange: { min: 5000000, max: 15000000 },
            imageUrl: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=500',
            description: 'Premium luxury villa project with modern amenities',
            details: { overview: 'Luxury living at its finest', projectsCount: 150, ongoingCount: 20, rating: 4.8 },
            createdAt: Date.now() - 7200000 // 2 hours ago
        },
        {
            id: 2,
            companyName: 'Modern Apartment Complex',
            location: 'bopal',
            propertyType: '2 BHK',
            status: 'new',
            priceRange: { min: 2500000, max: 8000000 },
            imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=500',
            description: 'Contemporary apartment complex with smart features',
            details: { overview: 'Modern living with smart technology', projectsCount: 120, ongoingCount: 15, rating: 4.5 },
            createdAt: Date.now() - 18000000 // 5 hours ago
        },
        {
            id: 3,
            companyName: 'Premium Residence',
            location: 'sg highway',
            propertyType: '3 BHK',
            status: 'launching soon',
            priceRange: { min: 8000000, max: 20000000 },
            imageUrl: 'https://images.unsplash.com/photo-1596205252569-bce681342e47?w=500',
            description: 'Premium residential project with world-class amenities',
            details: { overview: 'Premium lifestyle with luxury amenities', projectsCount: 200, ongoingCount: 25, rating: 4.9 },
            createdAt: Date.now() - 86400000 // 1 day ago
        }
    ], []);

    useEffect(() => {
        // Initialize with mock data if no projects exist
        if (projects.length === 0) {
            setProjects(mockData);
        }
    }, [projects.length, setProjects, mockData]);

    const handleAdd = (data) => {
        const newProject = {
            ...data,
            id: Date.now(),
            createdAt: Date.now(),
            imageUrl: data.imageUrl instanceof File ? URL.createObjectURL(data.imageUrl) : data.imageUrl,
            brochureUrl: data.brochureUrl instanceof File ? URL.createObjectURL(data.brochureUrl) : data.brochureUrl,
            screenshots: data.screenshots instanceof FileList ? Array.from(data.screenshots).map(file => URL.createObjectURL(file)) : data.screenshots || []
        };
        const updatedProjects = [newProject, ...projects];
        setProjects(updatedProjects);
        
        setSuccessMessage('Project added successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
    };

    const handleUpdate = (id, data) => {
        const updatedProjects = projects.map(item => 
            item.id === id ? {
                ...data,
                id,
                imageUrl: data.imageUrl instanceof File ? URL.createObjectURL(data.imageUrl) : data.imageUrl,
                brochureUrl: data.brochureUrl instanceof File ? URL.createObjectURL(data.brochureUrl) : data.brochureUrl,
                screenshots: data.screenshots instanceof FileList ? Array.from(data.screenshots).map(file => URL.createObjectURL(file)) : data.screenshots || []
            } : item
        );
        setProjects(updatedProjects);
        
        setSuccessMessage('Project updated successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
    };

    const handleDelete = (id) => {
        const updatedProjects = projects.filter(item => item.id !== id);
        setProjects(updatedProjects);
        
        setSuccessMessage('Project deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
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
                <h1 className="text-3xl font-bold text-white mb-2">Project Management</h1>
                <p className="text-gray-400">Manage your real estate projects and properties</p>
            </div>

            <ProjectManagement 
                projects={projects} 
                onAdd={handleAdd} 
                onUpdate={handleUpdate} 
                onDelete={handleDelete} 
            />
       
        </div>
    );
};

export default Projects; 