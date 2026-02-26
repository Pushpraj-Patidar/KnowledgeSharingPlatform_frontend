import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Edit, Trash2, PlusCircle, AlertCircle } from 'lucide-react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchMyArticles();
    }, [user, navigate]);

    const fetchMyArticles = async () => {
        try {
            const response = await api.get('/articles/my');
            setArticles(response.data);
        } catch (err) {
            setError('Failed to load your articles. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this article?')) {
            try {
                await api.delete(`/articles/${id}`);
                setArticles(articles.filter(a => a.id !== id));
            } catch (err) {
                alert('Failed to delete article');
            }
        }
    };

    if (loading) {
        return <div className="text-center py-20 animate-pulse text-textMuted text-xl">Loading dashboard...</div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface p-6 rounded-xl border border-slate-700 shadow-md">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Articles</h1>
                    <p className="text-textMuted">Manage your knowledge base</p>
                </div>
                <Link
                    to="/create-article"
                    className="bg-primary hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
                >
                    <PlusCircle className="w-5 h-5" /> Write New
                </Link>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5" />
                    <p>{error}</p>
                </div>
            )}

            {articles.length === 0 ? (
                <div className="text-center py-24 bg-surface rounded-xl border border-slate-700 border-dashed">
                    <div className="max-w-md mx-auto">
                        <h3 className="text-2xl font-semibold text-white mb-3">No articles yet</h3>
                        <p className="text-slate-400 mb-8">You haven't published any articles. Start sharing your knowledge with the community today!</p>
                        <Link
                            to="/create-article"
                            className="inline-flex items-center gap-2 text-primary hover:text-blue-400 font-medium bg-primary/10 hover:bg-primary/20 px-6 py-3 rounded-lg transition-colors"
                        >
                            <PlusCircle className="w-5 h-5" /> Create Your First Article
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="bg-surface rounded-xl border border-slate-700 overflow-hidden shadow-md">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-800/50 text-textMuted text-sm uppercase tracking-wider">
                                    <th className="p-4 font-medium">Title</th>
                                    <th className="p-4 font-medium">Category</th>
                                    <th className="p-4 font-medium">Published</th>
                                    <th className="p-4 font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {articles.map((article) => (
                                    <tr key={article.id} className="hover:bg-slate-750/50 transition-colors">
                                        <td className="p-4">
                                            <Link to={`/article/${article.id}`} className="font-semibold text-white hover:text-primary transition-colors block mb-1">
                                                {article.title}
                                            </Link>
                                            <div className="text-xs text-textMuted truncate max-w-xs sm:max-w-md">
                                                {article.summary}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="inline-block px-2.5 py-1 bg-slate-800 text-slate-300 text-xs rounded-md border border-slate-600">
                                                {article.category}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-slate-400 whitespace-nowrap">
                                            {new Date(article.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="p-4 text-right whitespace-nowrap">
                                            <div className="flex justify-end gap-3">
                                                <Link
                                                    to={`/edit-article/${article.id}`}
                                                    className="text-slate-400 hover:text-primary transition-colors p-2 rounded-md hover:bg-slate-700"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(article.id)}
                                                    className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-md hover:bg-slate-700"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
