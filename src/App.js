import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import AdminLayout from './components/Layout/AdminLayout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Users from './pages/Users';
import Blog from './pages/Blog';
import Media from './pages/Media';
import Contacts from './pages/Contacts';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PlottingPage from './pages/PlottingPage';
import { DataProvider } from './context/DataContext';

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="projects" element={<Projects />} />
              <Route path="users" element={<Users />} />
              <Route path="home-page" element={<HomePage />} />
              <Route path="about-page" element={<AboutPage />} />
              <Route path="blog" element={<Blog />} />
              <Route path="media" element={<Media />} />
              <Route path="contacts" element={<Contacts />} />
              <Route path="plotting" element={<PlottingPage />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;
