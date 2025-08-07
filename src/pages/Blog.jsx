import React, { useState, useEffect, useMemo } from 'react';
import { Card } from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import { InputField, TextareaField, SelectField, CheckboxField, FileUploadField } from '../components/UI/FormFields';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';

const BlogPostForm = ({ post, onSave, onCancel }) => {
  const initialFormState = {
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: 'real-estate',
    tags: '',
    status: 'draft',
    featured: false,
    image: null,
    publishDate: new Date().toISOString().split('T')[0]
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (post) {
      setFormData({
        ...initialFormState,
        ...post,
        // Ensure image is properly handled
        image: post.image || post.imageUrl || null
      });
    } else {
      setFormData(initialFormState);
    }
    setErrors({});
  }, [post]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title?.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.author?.trim()) {
      newErrors.author = 'Author is required';
    }
    
    if (!formData.content?.trim()) {
      newErrors.content = 'Content is required';
    }
    
    if (!formData.excerpt?.trim()) {
      newErrors.excerpt = 'Excerpt is required';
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
      setFormData(prev => ({ ...prev, image: file }));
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
      
      // Prepare data for submission
      const submitData = {
        ...formData
      };
      
      console.log('Form submitted with data:', submitData);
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
          label="Title"
          id="title"
          name="title"
          value={formData.title || ''}
          onChange={handleChange}
          className={errors.title ? 'border-red-500' : ''}
        />
        <InputField
          required
          label="Author"
          id="author"
          name="author"
          value={formData.author || ''}
          onChange={handleChange}
          className={errors.author ? 'border-red-500' : ''}
        />
      </div>

      {errors.title && (
        <p className="text-red-400 text-sm">{errors.title}</p>
      )}
      {errors.author && (
        <p className="text-red-400 text-sm">{errors.author}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SelectField
          required
          label="Category"
          id="category"
          name="category"
          value={formData.category || 'real-estate'}
          onChange={handleChange}
          options={[
            { value: 'real-estate', label: 'Real Estate' },
            { value: 'market-trends', label: 'Market Trends' },
            { value: 'investment', label: 'Investment' },
            { value: 'tips-guides', label: 'Tips & Guides' },
            { value: 'news', label: 'News' }
          ]}
        />
        <SelectField
          required
          label="Status"
          id="status"
          name="status"
          value={formData.status || 'draft'}
          onChange={handleChange}
          options={[
            { value: 'draft', label: 'Draft' },
            { value: 'published', label: 'Published' },
            { value: 'archived', label: 'Archived' }
          ]}
        />
      </div>

      <InputField
        label="Tags (comma separated)"
        id="tags"
        name="tags"
        value={formData.tags || ''}
        onChange={handleChange}
        placeholder="real-estate, investment, ahmedabad"
      />

      <TextareaField
        required
        label="Excerpt"
        id="excerpt"
        name="excerpt"
        value={formData.excerpt || ''}
        onChange={handleChange}
        rows="3"
        className={errors.excerpt ? 'border-red-500' : ''}
      />

      {errors.excerpt && (
        <p className="text-red-400 text-sm">{errors.excerpt}</p>
      )}

      <TextareaField
        required
        label="Content"
        id="content"
        name="content"
        value={formData.content || ''}
        onChange={handleChange}
        rows="8"
        className={errors.content ? 'border-red-500' : ''}
      />

      {errors.content && (
        <p className="text-red-400 text-sm">{errors.content}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Publish Date"
          id="publishDate"
          name="publishDate"
          type="date"
          value={formData.publishDate || ''}
          onChange={handleChange}
        />
        <FileUploadField
          label="Featured Image"
          name="image"
          value={formData.image}
          onChange={handleFileChange}
        />
      </div>

      {errors.image && (
        <p className="text-red-400 text-sm">{errors.image}</p>
      )}

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="featured"
          name="featured"
          checked={formData.featured || false}
          onChange={handleChange}
          className="rounded border-gray-600 bg-gray-800 text-indigo-500 focus:ring-indigo-500"
        />
        <label htmlFor="featured" className="text-sm text-gray-300">
          Featured Post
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
          Save Post
        </Button>
      </div>
    </form>
  );
};

const Blog = () => {
  const { blogPosts, setBlogPosts } = useData();
  const [successMessage, setSuccessMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  // Static demo data
  const mockData = useMemo(() => [
    {
      id: 1,
      title: 'Adani Realty: Redefining Urban Luxury in Ahmedabad',
      image: 'https://www.adanirealty.com/-/media/project/realty/commercial/ahmedabad/inspire-corporate-capital/outdoor/copy-of-cam_01-1920x1080_.ashx',
      excerpt: 'Adani Realty is renowned for its iconic projects like Shantigram, the largest integrated township in Gujarat.',
      content: 'Adani Realty is renowned for its iconic projects like Shantigram, the largest integrated township in Gujarat. With sprawling green spaces, world-class amenities, and contemporary architecture, Adani sets the benchmark for luxury living in Ahmedabad. Their developments offer a blend of comfort, security, and a vibrant community lifestyle.',
      author: 'Admin',
      category: 'real-estate',
      status: 'published',
      publishDate: '2024-01-15',
      featured: true,
      createdAt: Date.now() - 18000000 // 5 hours ago
    },
    {
      id: 2,
      title: 'Shivalik: Timeless Residences for Modern Families',
      image: 'https://i.ytimg.com/vi/Hu0G9cOdLJY/maxresdefault.jpg',
      excerpt: 'Shivalik Group is known for its premium residential projects such as Shivalik Shilp and Shivalik Edge.',
      content: 'Shivalik Group is known for its premium residential projects such as Shivalik Shilp and Shivalik Edge, which combine modern design with thoughtful amenities. Their homes are crafted for families seeking both elegance and practicality, with a focus on quality construction and prime locations across Ahmedabad.',
      author: 'Admin',
      category: 'real-estate',
      status: 'published',
      publishDate: '2024-01-10',
      featured: false,
      createdAt: Date.now() - 86400000 // 1 day ago
    },
    {
      id: 3,
      title: 'Godrej Garden City: Green Living in the City',
      image: 'https://oss-brigade.s3.ap-southeast-1.amazonaws.com/property/godrej-garden-city/banner__01e6de50-d969-4e68-a7c4-68ba8f10cd71.webp',
      excerpt: 'Godrej Garden City is a landmark township in Ahmedabad, offering over 40 acres of greenery and sustainable living.',
      content: 'Godrej Garden City is a landmark township in Ahmedabad, offering over 40 acres of greenery and sustainable living. Residents enjoy eco-friendly homes, landscaped gardens, and a host of lifestyle amenities. Godrej\'s commitment to sustainability and community living makes it a top choice for urban families.',
      author: 'Admin',
      category: 'real-estate',
      status: 'published',
      publishDate: '2024-01-05',
      featured: false,
      createdAt: Date.now() - 172800000 // 2 days ago
    }
  ], []);

  useEffect(() => {
    // Initialize with mock data if no blog posts exist
    if (blogPosts.length === 0) {
      setBlogPosts(mockData);
    }
  }, [blogPosts.length, setBlogPosts, mockData]);

  const handleAdd = (data) => {
    console.log('Adding new post with data:', data);
    
    const newPost = {
      ...data,
      id: Date.now(),
      createdAt: Date.now(),
      image: data.image instanceof File ? URL.createObjectURL(data.image) : (data.image || data.imageUrl),
      imageUrl: data.imageUrl instanceof File ? URL.createObjectURL(data.imageUrl) : (data.imageUrl || data.image)
    };
    
    console.log('New post created:', newPost);
    const updatedPosts = [newPost, ...blogPosts];
    setBlogPosts(updatedPosts);
    
    setSuccessMessage('Blog post added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

    const handleUpdate = (id, data) => {
    console.log('Updating post with ID:', id, 'Data:', data);
    
    const updatedPosts = blogPosts.map(item => 
      item.id === id ? {
        ...item, // Keep existing data
        ...data, // Override with new data
        id,
        image: data.image instanceof File ? URL.createObjectURL(data.image) : (data.image || item.image),
        imageUrl: data.imageUrl instanceof File ? URL.createObjectURL(data.imageUrl) : (data.imageUrl || item.imageUrl)
      } : item
    );
    
    setBlogPosts(updatedPosts);
    
    setSuccessMessage('Blog post updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDelete = (id) => {
    const updatedPosts = blogPosts.filter(item => item.id !== id);
    setBlogPosts(updatedPosts);
    
    setSuccessMessage('Blog post deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const openModalForEdit = (post) => {
    setEditingPost(post);
    setIsModalOpen(true);
  };

  const openModalForAdd = () => {
    setEditingPost(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPost(null);
  };

  const handleAddPost = (postData) => {
    handleAdd(postData);
    closeModal();
  };

  const handleUpdatePost = (updatedPost) => {
    handleUpdate(editingPost.id, updatedPost);
    closeModal();
  };

  const handleDeletePost = (id) => {
    handleDelete(id);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published':
        return 'bg-green-500/20 text-green-400';
      case 'draft':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'archived':
        return 'bg-gray-500/20 text-gray-400';
      default:
        return 'bg-blue-500/20 text-blue-400';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'real-estate':
        return 'bg-blue-500/20 text-blue-400';
      case 'market-trends':
        return 'bg-green-500/20 text-green-400';
      case 'investment':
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
        <h1 className="text-3xl font-bold text-white mb-2">Blog Management</h1>
        <p className="text-gray-400">Manage your blog posts and articles</p>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Blog Posts</h2>
          <Button onClick={openModalForAdd} variant="primary">
            <Plus size={18} /> Add New Post
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(blogPosts || []).map((post, index) => {
            if (!post || typeof post !== 'object') return null;
            const imageUrl = post.image || post.imageUrl || 'https://placehold.co/400x250/1f2937/4b5563?text=No+Image';
            return (
              <div key={post.id || index} className="bg-gray-800 rounded-lg overflow-hidden hover:bg-gray-700/50 transition-colors">
                <img 
                  src={imageUrl} 
                  alt={post.title || 'Blog Post'} 
                  className="w-full h-48 object-cover" 
                />
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(post.status)}`}>
                      {post.status || 'draft'}
                    </span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(post.category)}`}>
                      {post.category || 'general'}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {post.title || 'Untitled Post'}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-3">
                    {post.excerpt || post.content?.substring(0, 100) || 'No excerpt available'}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span>By {post.author || 'Admin'}</span>
                    <span>{post.publishDate || 'Draft'}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => openModalForEdit(post)} className="flex-1">
                      <Edit size={16} />
                    </Button>
                    <Button variant="danger" onClick={() => handleDeletePost(post.id)} className="flex-1">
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
        title={editingPost ? "Edit Blog Post" : "Add New Blog Post"}
      >
        <BlogPostForm 
          post={editingPost} 
          onSave={editingPost ? handleUpdatePost : handleAddPost} 
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
};

export default Blog; 