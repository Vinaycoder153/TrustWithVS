import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import VoiceAgentWidget from './components/VoiceAgentWidget';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Offers from './pages/Offers';
import Subscription from './pages/Subscription';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Admin from './pages/Admin';

function Layout({ children, noFooter }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      {!noFooter && <Footer />}
      <VoiceAgentWidget />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#0F1535',
              color: '#E0E0E0',
              border: '1px solid #1E2849',
              fontFamily: 'Rajdhani, sans-serif',
            },
            success: { iconTheme: { primary: '#00FF9F', secondary: '#0A0E27' } },
            error: { iconTheme: { primary: '#FF006E', secondary: '#0A0E27' } },
          }}
        />
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/services/:id" element={<Layout><ServiceDetail /></Layout>} />
          <Route path="/offers" element={<Layout><Offers /></Layout>} />
          <Route path="/subscription" element={<Layout><Subscription /></Layout>} />
          <Route path="/login" element={<Layout noFooter><Login /></Layout>} />
          <Route path="/register" element={<Layout noFooter><Register /></Layout>} />
          <Route
            path="/dashboard"
            element={
              <Layout>
                <ProtectedRoute><Dashboard /></ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/profile"
            element={
              <Layout>
                <ProtectedRoute><Profile /></ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/messages"
            element={
              <Layout noFooter>
                <ProtectedRoute requiresPremium><Messages /></ProtectedRoute>
              </Layout>
            }
          />
          <Route
            path="/admin"
            element={
              <Layout>
                <ProtectedRoute><Admin /></ProtectedRoute>
              </Layout>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
