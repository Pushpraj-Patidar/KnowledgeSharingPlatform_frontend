import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User as UserIcon, Tag as TagIcon, ArrowLeft } from 'lucide-react';
import api from '../api/axiosConfig';

const ArticleDetail = () => {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchArticle();
    }, [id]);

    const fetchArticle = async () => {
        try {
            const response = await api.get(`/articles/${id}`);
            setArticle(response.data);
        } catch (err) {
            setError('Article not found or failed to load.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto p-6 bg-surface rounded-xl border border-slate-700 animate-pulse">
                <div className="h-8 bg-slate-700 w-3/4 rounded mb-6"></div>
                <div className="flex gap-4 mb-8">
                    <div className="h-4 bg-slate-700 w-24 rounded"></div>
                    <div className="h-4 bg-slate-700 w-32 rounded"></div>
                </div>
                <div className="space-y-4">
                    <div className="h-4 bg-slate-700 w-full rounded"></div>
                    <div className="h-4 bg-slate-700 w-full rounded"></div>
                    <div className="h-4 bg-slate-700 w-5/6 rounded"></div>
                </div>
            </div>
        );
    }

    if (error || !article) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-red-400 mb-4">{error}</h2>
                <Link to="/" className="text-primary hover:underline flex items-center justify-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <Link to="/" className="inline-flex items-center gap-2 text-textMuted hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Articles
            </Link>

            <article className="bg-surface rounded-2xl border border-slate-700 overflow-hidden shadow-lg">
                {/* Header */}
                <div className="p-8 md:p-10 border-b border-slate-700 bg-gradient-to-br from-slate-800/80 to-surface">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="bg-primary/20 text-primary uppercase text-xs font-bold tracking-wider px-3 py-1.5 rounded-md">
                            {article.category}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-8">
                        {article.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white font-medium">
                                {article.authorName.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-medium text-slate-200">{article.authorName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {new Date(article.createdAt).toLocaleDateString(undefined, {
                                year: 'numeric', month: 'long', day: 'numeric'
                            })}
                        </div>
                        {article.updatedAt && article.updatedAt !== article.createdAt && (
                            <div className="text-slate-500 italic">
                                (Updated: {new Date(article.updatedAt).toLocaleDateString()})
                            </div>
                        )}
                    </div>
                </div>

                {/* AI Summary Banner */}
                {article.summary && (
                    <div className="bg-primary/5 border-b border-primary/20 p-6 md:px-10">
                        <div className="flex gap-3">
                            <div className="flex-shrink-0 mt-1">
                                <div className="bg-primary/20 text-primary px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1 w-max">
                                    ✨ AI Summary
                                </div>
                            </div>
                            <p className="text-slate-300 italic text-sm leading-relaxed">
                                {article.summary}
                            </p>
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="p-8 md:p-10">
                    <div
                        className="prose prose-invert max-w-none prose-pre:bg-background prose-pre:border prose-pre:border-slate-700 prose-a:text-primary hover:prose-a:text-blue-400 prose-img:rounded-xl"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                </div>

                {/* Footer / Tags */}
                {(article.tags && article.tags.length > 0) && (
                    <div className="p-8 md:p-10 border-t border-slate-700 bg-slate-800/30">
                        <h3 className="text-sm font-semibold text-textMuted uppercase tracking-wider mb-4 flex items-center gap-2">
                            <TagIcon className="w-4 h-4" /> Associated Tags
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {article.tags.map(tag => (
                                <span key={tag} className="bg-slate-700/50 text-slate-300 px-3 py-1.5 rounded-lg text-sm border border-slate-600">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </article>
        </div>
    );
};

export default ArticleDetail;
