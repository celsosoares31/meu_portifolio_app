import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

type Page = 'home' | 'about' | 'projects' | 'blog' | 'blog-post' | 'contact' | 'admin' | 'admin-dashboard';

interface NavigationParams {
  slug?: string;
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [params, setParams] = useState<NavigationParams>({});
  const { user } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const [page, ...paramParts] = hash.split('/');
        if (page === 'blog' && paramParts[0]) {
          setCurrentPage('blog-post');
          setParams({ slug: paramParts[0] });
        } else {
          setCurrentPage(page as Page);
          setParams({});
        }
      } else {
        setCurrentPage('home');
        setParams({});
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: string, newParams?: Record<string, string>) => {
    if (page === 'blog-post' && newParams?.slug) {
      window.location.hash = `blog/${newParams.slug}`;
    } else {
      window.location.hash = page;
    }
  };

  const renderPage = () => {
    if (currentPage === 'admin') {
      if (user) {
        return <AdminDashboard onLogout={() => handleNavigate('home')} />;
      }
      return <AdminLogin onLoginSuccess={() => setCurrentPage('admin-dashboard')} />;
    }

    if (currentPage === 'admin-dashboard') {
      if (!user) {
        setCurrentPage('admin');
        return <AdminLogin onLoginSuccess={() => setCurrentPage('admin-dashboard')} />;
      }
      return <AdminDashboard onLogout={() => handleNavigate('home')} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'projects':
        return <Projects />;
      case 'blog':
        return <Blog onNavigate={handleNavigate} />;
      case 'blog-post':
        return <BlogPost slug={params.slug || ''} onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  const showNavAndFooter = !currentPage.includes('admin');

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      {showNavAndFooter && <Navigation currentPage={currentPage} onNavigate={handleNavigate} />}
      <main>{renderPage()}</main>
      {showNavAndFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
