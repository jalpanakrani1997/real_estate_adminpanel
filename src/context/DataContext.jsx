import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  // Synchronously initialize from localStorage
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('adminProjects');
    return saved ? JSON.parse(saved) : [];
  });
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('adminUsers');
    return saved ? JSON.parse(saved) : [];
  });
  const [media, setMedia] = useState(() => {
    const saved = localStorage.getItem('adminMedia');
    return saved ? JSON.parse(saved) : [];
  });
  const [blogPosts, setBlogPosts] = useState(() => {
    const saved = localStorage.getItem('adminBlogPosts');
    return saved ? JSON.parse(saved) : [];
  });
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('adminContacts');
    return saved ? JSON.parse(saved) : [];
  });
  const [aboutContent, setAboutContent] = useState(() => {
    const saved = localStorage.getItem('adminAboutContent');
    return saved ? JSON.parse(saved) : [];
  });
  const [homeContent, setHomeContent] = useState(() => {
    const saved = localStorage.getItem('adminHomeContent');
    return saved ? JSON.parse(saved) : [];
  });

  // Remove the useEffect that loads data from localStorage

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('adminProjects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('adminUsers', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('adminMedia', JSON.stringify(media));
  }, [media]);

  useEffect(() => {
    localStorage.setItem('adminBlogPosts', JSON.stringify(blogPosts));
  }, [blogPosts]);

  useEffect(() => {
    localStorage.setItem('adminContacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('adminAboutContent', JSON.stringify(aboutContent));
  }, [aboutContent]);

  useEffect(() => {
    localStorage.setItem('adminHomeContent', JSON.stringify(homeContent));
  }, [homeContent]);

  // Dashboard stats
  const dashboardStats = {
    projects: projects.length,
    users: users.length,
    media: media.length,
    blogPosts: blogPosts.length,
    contacts: contacts.length,
    aboutContent: aboutContent.length,
    homeContent: homeContent.length
  };

  // Recent activities
  const recentActivities = [
    ...projects.slice(0, 3).map(project => ({
      type: 'project',
      message: `New project "${project.companyName}" added`,
      timestamp: project.createdAt || Date.now(),
      color: 'green'
    })),
    ...blogPosts.slice(0, 2).map(post => ({
      type: 'blog',
      message: `Blog post "${post.title}" published`,
      timestamp: post.createdAt || Date.now(),
      color: 'blue'
    })),
    ...contacts.slice(0, 2).map(contact => ({
      type: 'contact',
      message: `New contact inquiry from ${contact.name}`,
      timestamp: contact.createdAt || Date.now(),
      color: 'yellow'
    }))
  ].sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);

  const value = {
    // Data
    projects,
    users,
    media,
    blogPosts,
    contacts,
    aboutContent,
    homeContent,
    // Setters
    setProjects,
    setUsers,
    setMedia,
    setBlogPosts,
    setContacts,
    setAboutContent,
    setHomeContent,
    // Computed values
    dashboardStats,
    recentActivities
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}; 