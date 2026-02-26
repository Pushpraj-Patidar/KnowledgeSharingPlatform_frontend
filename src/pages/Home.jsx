import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bot, FileText, Tag as TagIcon, ArrowRight, User as UserIcon } from 'lucide-react';
import api from '../api/axiosConfig';

const Home = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [categories, setCategories] = useState(['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Data Science', 'Other']);

    useEffect(() => {
        fetchArticles();
    }, [search, category]);

    const fetchArticles = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (search) params.append('keyword', search);
            if (category) params.append('category', category);

            const response = await api.get(`/articles?${params.toString()}`);
            setArticles(response.data);
        } catch (err) {
            console.error('Failed to fetch articles', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <section className="text-center py-12 px-4 bg-surface rounded-2xl border border-slate-700 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -m-16 opacity-10">
                    <Bot className="w-64 h-64 text-primary" />
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
                    Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Insights</span>
                </h1>
                <p className="text-textMuted text-lg max-w-2xl mx-auto mb-8">
                    Read, write, and share technical knowledge. Powered by AI to help you write clearer and more concise articles.
                </p>

                {/* Search & Filter */}
                <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 relative z-10">
                    <input
                        type="text"
                        placeholder="Search articles by title, content, or tags..."
                        className="flex-grow bg-background border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-inner"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        className="bg-background border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-inner"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </section>

            {/* Article List */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <FileText className="text-primary" /> Latest Articles
                    </h2>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="animate-pulse bg-surface h-72 rounded-xl border border-slate-700 p-6 flex flex-col gap-4">
                                <div className="h-4 bg-slate-700 w-1/4 rounded"></div>
                                <div className="h-8 bg-slate-700 w-3/4 rounded mt-2"></div>
                                <div className="h-20 bg-slate-700 w-full rounded mt-4"></div>
                                <div className="mt-auto flex gap-2">
                                    <div className="h-6 bg-slate-700 w-16 rounded-full"></div>
                                    <div className="h-6 bg-slate-700 w-16 rounded-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : articles.length === 0 ? (
                    <div className="text-center py-20 bg-surface rounded-xl border border-slate-700">
                        <h3 className="text-xl font-medium text-textMuted mb-2">No articles found</h3>
                        <p className="text-slate-500">Try adjusting your search or category filter.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {articles.map(article => (
                            <Link
                                key={article.id}
                                to={`/article/${article.id}`}
                                className="group bg-surface hover:bg-slate-800 border border-slate-700 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 flex flex-col h-full relative overflow-hidden"
                            >
                                <div className="flex items-center justify-between mb-3 text-sm">
                                    <span className="text-primary font-medium tracking-wide uppercase text-xs px-2 py-1 bg-primary/10 rounded-md">
                                        {article.category}
                                    </span>
                                    <span className="text-textMuted text-xs flex items-center gap-1">
                                        <UserIcon className="w-3 h-3" /> {article.authorName}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                    {article.title}
                                </h3>

                                <p className="text-textMuted text-sm mb-6 flex-grow line-clamp-3">
                                    {article.summary || article.content.substring(0, 150) + '...'}
                                </p>

                                <div className="mt-auto border-t border-slate-700 pt-4 flex items-center justify-between">
                                    <div className="flex flex-wrap gap-2">
                                        {article.tags.slice(0, 2).map(tag => (
                                            <span key={tag} className="text-xs flex items-center gap-1 text-slate-400 bg-slate-800 px-2 py-1 rounded-md">
                                                <TagIcon className="w-3 h-3" /> {tag}
                                            </span>
                                        ))}
                                        {article.tags.length > 2 && (
                                            <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded-md">+{article.tags.length - 2}</span>
                                        )}
                                    </div>
                                    <ArrowRight className="text-slate-500 group-hover:text-primary transition-colors w-5 h-5" />
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
