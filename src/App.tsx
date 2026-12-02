import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useAuth } from './contexts/AuthContext';
import { LandingView } from './components/landing/LandingView';
import type { NavTab } from './components/layout/Sidebar';
import type { CertTask } from './types';
import { api } from './api/client';

// Lazy-load authenticated console & login modules so the public SEO homepage (/) loads with minimal JS payload
const Navbar = lazy(() => import('./components/layout/Navbar').then(m => ({ default: m.Navbar })));
const Sidebar = lazy(() => import('./components/layout/Sidebar').then(m => ({ default: m.Sidebar })));
const Footer = lazy(() => import('./components/layout/Footer').then(m => ({ default: m.Footer })));
const OverviewView = lazy(() => import('./components/dashboard/OverviewView').then(m => ({ default: m.OverviewView })));
const TasksView = lazy(() => import('./components/tasks/TasksView').then(m => ({ default: m.TasksView })));
const TaskWizardModal = lazy(() => import('./components/tasks/TaskWizardModal').then(m => ({ default: m.TaskWizardModal })));
const CertsView = lazy(() => import('./components/certs/CertsView').then(m => ({ default: m.CertsView })));
const CredentialsView = lazy(() => import('./components/credentials/CredentialsView').then(m => ({ default: m.CredentialsView })));
const AcmeAccountsView = lazy(() => import('./components/acme/AcmeAccountsView').then(m => ({ default: m.AcmeAccountsView })));
const MonitorsView = lazy(() => import('./components/monitors/MonitorsView').then(m => ({ default: m.MonitorsView })));
const NotifyView = lazy(() => import('./components/notify/NotifyView').then(m => ({ default: m.NotifyView })));
const UsersView = lazy(() => import('./components/users/UsersView').then(m => ({ default: m.UsersView })));
const SettingsView = lazy(() => import('./components/settings/SettingsView').then(m => ({ default: m.SettingsView })));
const TaskExecutionModal = lazy(() => import('./components/tasks/TaskExecutionModal').then(m => ({ default: m.TaskExecutionModal })));
const LoginView = lazy(() => import('./components/auth/LoginView').then(m => ({ default: m.LoginView })));
const OAuthCallback = lazy(() => import('./components/auth/OAuthCallback').then(m => ({ default: m.OAuthCallback })));

const PageFallback: React.FC = () => (
  <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
    <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-emerald-500"></div>
  </div>
);

export const App: React.FC = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    const saved = localStorage.getItem('sslmate_active_tab') as NavTab;
    return saved || 'tasks';
  });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('sslmate_dark_mode');
    return saved !== null ? saved === 'true' : false;
  });

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    localStorage.setItem('sslmate_active_tab', tab);
  };

  // Modals state
  const [wizardOpen, setWizardOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<CertTask | null>(null);
  
  // Terminal / Execution Modal state
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalTaskId, setTerminalTaskId] = useState('');
  const [terminalTaskName, setTerminalTaskName] = useState('');

  // Handle Dark mode class (Enforce pure light mode on public landing & login pages)
  useEffect(() => {
    localStorage.setItem('sslmate_dark_mode', darkMode.toString());
    if (darkMode && user) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode, user]);

  const currentPath = window.location.pathname;

  // Handle OAuth Callback route
  if (currentPath === '/oauth/callback') {
    return (
      <Suspense fallback={<PageFallback />}>
        <OAuthCallback />
      </Suspense>
    );
  }

  const isLoginRoute = currentPath === '/login' || currentPath.startsWith('/login/');

  // If unauthenticated and visiting the public homepage (/), render LandingView immediately for SEO & zero-latency LCP
  if (!user && !loading && !isLoginRoute) {
    return <LandingView />;
  }

  // Handle Auth Session Loading
  if (loading) {
    return <PageFallback />;
  }

  // Handle /login route
  if (isLoginRoute) {
    if (user) {
      window.location.replace('/');
      return null;
    }
    return (
      <Suspense fallback={<PageFallback />}>
        <LoginView />
      </Suspense>
    );
  }

  if (!user) {
    return <LandingView />;
  }

  const handleOpenNewTask = () => {
    setEditingTask(null);
    setWizardOpen(true);
  };

  const handleEditTask = (task: CertTask) => {
    setEditingTask(task);
    setWizardOpen(true);
  };

  const handleOpenLiveLogs = (taskId: string, taskName: string) => {
    setTerminalTaskId(taskId);
    setTerminalTaskName(taskName);
    setTerminalOpen(true);
  };

  const handleRetryTask = async (taskId: string) => {
    try {
      await api.runTask(taskId);
    } catch (err) {
      console.error('Failed to retry task:', err);
    }
  };

  return (
    <Suspense fallback={<PageFallback />}>
      <div className="h-screen flex flex-col overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Navbar (Fixed at top) */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenNewTask={handleOpenNewTask}
        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
      />

      {/* Body: Sidebar + Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={handleSelectTab}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileOpen={mobileMenuOpen}
          setMobileOpen={setMobileMenuOpen}
        />

        <main className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col justify-between p-3 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col pb-6">
            {activeTab === 'overview' && (
              <OverviewView
                onOpenNewTask={handleOpenNewTask}
                onNavigateToTasks={() => setActiveTab('tasks')}
                onNavigateToCerts={() => setActiveTab('certs')}
                onOpenInspectModal={() => setActiveTab('certs')}
                onOpenLiveLogs={handleOpenLiveLogs}
              />
            )}

            {activeTab === 'tasks' && (
              <TasksView
                onOpenNewTask={handleOpenNewTask}
                onEditTask={handleEditTask}
                onOpenLiveLogs={handleOpenLiveLogs}
              />
            )}

            {activeTab === 'certs' && (
              <CertsView />
            )}

            {activeTab === 'credentials' && (
              <CredentialsView />
            )}

            {activeTab === 'acme' && (
              <AcmeAccountsView />
            )}

            {activeTab === 'monitors' && (
              <MonitorsView />
            )}

            {activeTab === 'notify' && (
              <NotifyView />
            )}

            {activeTab === 'users' && (
              <UsersView />
            )}

            {activeTab === 'settings' && (
              <SettingsView />
            )}
          </div>

          {/* Enterprise Footer */}
          <Footer />
        </main>
      </div>

      {/* 3-Step Wizard Modal */}
      <TaskWizardModal
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        initialTask={editingTask}
        onSuccess={(taskId, runNow) => {
          setWizardOpen(false);
          if (runNow && taskId) {
            setTimeout(() => {
              handleOpenLiveLogs(taskId, editingTask ? editingTask.name : '自动化证书任务');
            }, 100);
          }
        }}
      />

      {/* Modern Dynamic Pipeline Execution Pop Modal */}
      <TaskExecutionModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        taskId={terminalTaskId}
        taskName={terminalTaskName}
        onNavigateToCerts={() => {
          setActiveTab('certs');
        }}
        onRetryTask={handleRetryTask}
      />
      </div>
    </Suspense>
  );
};
