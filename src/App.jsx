import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import DetailPage from './pages/DetailPage';

/* ----------------------------------
   Global Loader Component
---------------------------------- */
const FullScreenLoader = ({ text = 'Loading...' }) => (
  <div className="min-h-screen flex flex-col items-center justify-center 
                  bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    <div className="relative">
      <div className="h-14 w-14 rounded-full border-4 border-slate-300"></div>
      <div className="absolute top-0 left-0 h-14 w-14 rounded-full 
                      border-4 border-indigo-600 border-t-transparent animate-spin"></div>
    </div>
    <p className="mt-4 text-slate-700 font-medium tracking-wide">{text}</p>
  </div>
);

/* ----------------------------------
   Private Route with Auth Loader
---------------------------------- */
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <FullScreenLoader text="Checking authentication..." />;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

/* ----------------------------------
   Modern Layout Wrapper
---------------------------------- */
const Layout = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    {/* Glass Container */}
    <main
      className="container mx-auto max-w-7xl px-4 py-10
                 animate-fadeIn"
    >
      <div className="rounded-2xl bg-white/70 backdrop-blur-xl shadow-xl border border-white/40 p-6 md:p-10">
        <Suspense fallback={<FullScreenLoader text="Loading content..." />}>
          {children}
        </Suspense>
      </div>
    </main>
  </div>
);

/* ----------------------------------
   App Routes
---------------------------------- */
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route
            path="/main"
            element={
              <PrivateRoute>
                <Layout>
                  <MainPage />
                </Layout>
              </PrivateRoute>
            }
          />

          <Route
            path="/detail/:id"
            element={
              <PrivateRoute>
                <Layout>
                  <DetailPage />
                </Layout>
              </PrivateRoute>
            }
          />

          {/* Redirects */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
