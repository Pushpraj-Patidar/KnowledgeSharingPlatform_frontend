import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ArticleDetail from './pages/ArticleDetail';
import CreateEditArticle from './pages/CreateEditArticle';
import { AuthContext } from './context/AuthContext';

function App() {
    const { user } = React.useContext(AuthContext);

    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
                <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
                <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
                <Route path="/article/:id" element={<ArticleDetail />} />
                <Route path="/create-article" element={user ? <CreateEditArticle /> : <Navigate to="/login" />} />
                <Route path="/edit-article/:id" element={user ? <CreateEditArticle /> : <Navigate to="/login" />} />
            </Routes>
        </Layout>
    );
}

export default App;
