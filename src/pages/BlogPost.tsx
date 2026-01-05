import { useEffect, useState } from 'react';
import { Calendar, ArrowLeft, Tag } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { BlogPost } from '../types/database';

interface BlogPostProps {
  slug: string;
  onNavigate: (page: string) => void;
}

export default function BlogPostPage({ slug, onNavigate }: BlogPostProps) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

      if (data) {
        setPost(data);
      }
      setLoading(false);
    }

    fetchPost();
  }, [slug]);

  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('# ')) {
        return (
          <h1 key={index} className="text-4xl font-bold text-slate-900 dark:text-white mb-6 mt-8">
            {line.replace('# ', '')}
          </h1>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h2 key={index} className="text-3xl font-bold text-slate-900 dark:text-white mb-4 mt-8">
            {line.replace('## ', '')}
          </h2>
        );
      }
      if (line.startsWith('### ')) {
        return (
          <h3 key={index} className="text-2xl font-bold text-slate-900 dark:text-white mb-3 mt-6">
            {line.replace('### ', '')}
          </h3>
        );
      }
      if (line.startsWith('```')) {
        return null;
      }
      if (line.match(/^```\w+$/)) {
        return null;
      }
      if (line.startsWith('- ')) {
        return (
          <li key={index} className="text-slate-600 dark:text-slate-300 mb-2 ml-6">
            {line.replace('- ', '')}
          </li>
        );
      }
      if (line.trim() === '') {
        return <div key={index} className="h-4" />;
      }

      const isCodeLine = post?.content
        .split('\n')
        .slice(0, index)
        .filter(l => l.startsWith('```')).length % 2 === 1;

      if (isCodeLine && !line.startsWith('```')) {
        return (
          <div key={index} className="bg-slate-900 dark:bg-slate-950 text-emerald-400 px-4 py-1 font-mono text-sm overflow-x-auto">
            {line}
          </div>
        );
      }

      return (
        <p key={index} className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
          {line}
        </p>
      );
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-4" />
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mb-8" />
            <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded mb-8" />
            <div className="space-y-4">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Post Not Found
          </h1>
          <button
            onClick={() => onNavigate('blog')}
            className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium"
          >
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate('blog')}
          className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Blog</span>
        </button>

        <header className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-400">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <time>
                {new Date(post.publish_date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
            </div>
            <div className="flex items-center space-x-2">
              <Tag className="w-4 h-4" />
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </header>

        {post.featured_image && (
          <div className="mb-8 rounded-xl overflow-hidden">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full h-auto"
            />
          </div>
        )}

        <div className="prose prose-lg dark:prose-invert max-w-none">
          {renderContent(post.content)}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              About the Author
            </h3>
            <p className="text-slate-600 dark:text-slate-300">
              John Developer is a full-stack web developer with over 6 years of experience
              building modern web applications. Passionate about sharing knowledge and helping
              others grow in their development journey.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
