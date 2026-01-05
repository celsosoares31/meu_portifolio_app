import { useState } from 'react';
import { LogOut, FolderKanban, FileText } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ProjectManager from '../components/admin/ProjectManager';
import BlogManager from '../components/admin/BlogManager';

interface AdminDashboardProps {
  onLogout: () => void;
}

type Tab = 'projects' | 'blog';

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('projects');
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    onLogout();
  };

  const tabs = [
    { id: 'projects' as Tab, label: 'Projects', icon: FolderKanban },
    { id: 'blog' as Tab, label: 'Blog Posts', icon: FileText },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Content Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Manage your portfolio projects and blog posts
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-slate-600 dark:text-slate-400">Signed in as</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {user?.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
          <div className="border-b border-slate-200 dark:border-slate-700">
            <div className="flex space-x-1 p-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'projects' && <ProjectManager />}
            {activeTab === 'blog' && <BlogManager />}
          </div>
        </div>
      </div>
    </div>
  );
}
