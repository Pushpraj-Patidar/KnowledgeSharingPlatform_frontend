import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Wand2, Save, X, Plus, AlertCircle } from 'lucide-react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const modules = {
    toolbar: [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        ['link', 'code-block'],
        ['clean']
    ],
};

const CreateEditArticle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Tech');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);
    const [error, setError] = useState('');

    const isEditMode = !!id;
    const categories = ['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Data Science', 'Other'];

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
        if (isEditMode) {
            fetchArticle();
        }
    }, [id, user, navigate]);

    const fetchArticle = async () => {
        try {
            const response = await api.get(`/articles/${id}`);
            const article = response.data;
            setTitle(article.title);
            setCategory(article.category);
            setContent(article.content);
            setTags(article.tags || []);
        } catch (err) {
            setError('Failed to load article for editing.');
        }
    };

    const handleAddTag = (e) => {
        e.preventDefault();
        if (tagInput.trim() && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const handleImproveWithAI = async () => {
        if (!content || content.length < 20) {
            setError('Content is too short for AI to improve. Please write more.');
            return;
        }
        setAiLoading(true);
        setError('');

        try {
            // Basic text extraction from HTML for AI mock
            const tempDiv = document.createElement("div");
            tempDiv.innerHTML = content;
            const plainText = tempDiv.textContent || tempDiv.innerText || "";

            const response = await api.post('/ai/improve', { content: plainText });

            if (response.data.improvedContent) {
                // Mock returns simple text, convert to basic paragraph
                setContent(`<p>${response.data.improvedContent}</p>`);
            }
            if (response.data.suggestedTitle) {
                setTitle(response.data.suggestedTitle);
            }
            if (response.data.suggestedTags) {
                // Merge tags
                const newTags = [...new Set([...tags, ...response.data.suggestedTags])];
                setTags(newTags);
            }
            // Note: Backend handles summary generation on save

        } catch (err) {
            setError('AI improvement failed. Please try again.');
        } finally {
            setAiLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !content || !category) {
            setError('Please fill in all required fields');
            return;
        }

        setLoading(true);
        setError('');

        const articleData = { title, content, category, tags };

        try {
            if (isEditMode) {
                await api.put(`/articles/${id}`, articleData);
            } else {
                await api.post('/articles', articleData);
            }
            navigate('/dashboard');
        } catch (err) {
            setError(`Failed to ${isEditMode ? 'update' : 'create'} article.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="bg-surface rounded-2xl border border-slate-700 shadow-xl overflow-hidden">
                <div className="p-6 md:p-8 border-b border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            {isEditMode ? 'Edit Article' : 'Create New Article'}
                        </h1>
                        <p className="text-textMuted mt-1">Share your knowledge with the world</p>
                    </div>

                    <button
                        type="button"
                        onClick={handleImproveWithAI}
                        disabled={aiLoading}
                        className="group flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-purple-600 hover:from-purple-500 hover:to-secondary text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-purple-500/20 disabled:opacity-70"
                    >
                        {aiLoading ? (
                            <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> AI processing...</span>
                        ) : (
                            <><Wand2 className="w-5 h-5 group-hover:scale-110 transition-transform" /> Improve with AI ✨</>
                        )}
                    </button>
                </div>

                {error && (
                    <div className="m-6 bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p>{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-textMuted mb-2">Title <span className="text-red-400">*</span></label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter an engaging title"
                                className="w-full bg-background border border-slate-600 rounded-xl px-4 py-3 text-white text-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-inner"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-textMuted mb-2">Category <span className="text-red-400">*</span></label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full bg-background border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-inner"
                            >
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="editor-container border border-slate-600 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition">
                        <div className="bg-slate-800 border-b border-slate-600 p-2 flex justify-between items-center text-sm font-medium text-textMuted px-4">
                            Content <span className="text-red-400">*</span>
                        </div>
                        <ReactQuill
                            theme="snow"
                            value={content}
                            onChange={setContent}
                            modules={modules}
                            className="bg-background text-white min-h-[300px]"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-textMuted mb-2">Tags</label>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {tags.map(tag => (
                                <span key={tag} className="flex items-center gap-1 bg-slate-700 border border-slate-600 text-slate-200 px-3 py-1 rounded-lg text-sm">
                                    {tag}
                                    <button type="button" onClick={() => removeTag(tag)} className="text-slate-400 hover:text-red-400 transition-colors">
                                        <X className="w-3 h-3" />
                                    </button>
                                </span>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddTag(e)}
                                placeholder="Add tags (press Enter or click add)"
                                className="flex-grow bg-background border border-slate-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                            />
                            <button
                                type="button"
                                onClick={handleAddTag}
                                className="bg-slate-700 hover:bg-slate-600 text-white px-4 rounded-xl transition-colors flex items-center justify-center border border-slate-600"
                            >
                                <Plus className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <div className="border-t border-slate-700 pt-6 flex justify-end gap-4">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="px-6 py-2.5 border border-slate-600 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-8 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-primary/20 disabled:opacity-70"
                        >
                            <Save className="w-5 h-5" />
                            {loading ? 'Saving...' : (isEditMode ? 'Update' : 'Publish')}
                        </button>
                    </div>
                </form>
            </div>

            {/* Global overrides for react-quill dark mode */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .ql-toolbar.ql-snow { border: none !important; background-color: #1e293b; color: #f8fafc; }
        .ql-container.ql-snow { border: none !important; font-family: inherit; font-size: 1rem; }
        .ql-editor { min-height: 300px; padding: 1.5rem; }
        .ql-snow.ql-toolbar button, .ql-snow .ql-toolbar button { color: #f8fafc; }
        .ql-snow.ql-toolbar button:hover, .ql-snow .ql-toolbar button:hover, .ql-snow.ql-toolbar button.ql-active, .ql-snow .ql-toolbar button.ql-active { color: #3b82f6; }
        .ql-snow .ql-stroke { stroke: #94a3b8; }
        .ql-snow .ql-fill, .ql-snow .ql-stroke.ql-fill { fill: #94a3b8; }
        .ql-snow.ql-toolbar button:hover .ql-stroke, .ql-snow .ql-toolbar button:hover .ql-stroke, .ql-snow.ql-toolbar button.ql-active .ql-stroke, .ql-snow .ql-toolbar button.ql-active .ql-stroke { stroke: #3b82f6; }
        .ql-snow.ql-toolbar button:hover .ql-fill, .ql-snow .ql-toolbar button:hover .ql-fill, .ql-snow.ql-toolbar button.ql-active .ql-fill, .ql-snow .ql-toolbar button.ql-active .ql-fill { fill: #3b82f6; }
      `}} />
        </div>
    );
};

export default CreateEditArticle;
