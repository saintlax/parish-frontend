import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import MassSchedule from './pages/MassSchedule';
import Homilies from './pages/Homilies';
import { useLiturgy } from './hooks/useLiturgy';
import LiturgyDebugger from './components/ui/LiturgyDebugger';
import Records from './pages/Records';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/auth/AdminRoute';
import BookMass from './pages/BookMass';
import AdminContent from './pages/AdminContent';
// This Layout component ensures the Navbar/Footer are always present
const RootLayout = () => {
  const { colorClass, name } = useLiturgy();

  return (
    <div className={`${colorClass} min-h-screen transition-colors duration-1000`}>
      <Navbar />
      {/* Small subtle indicator of the season */}
      <div className="bg-stone-100 text-[10px] text-center py-1 uppercase tracking-widest text-stone-400">
        Current Liturgical Season: <span className="font-bold">{name}</span>
      </div>
      <main className="flex-grow">
        <Outlet /> 
      </main>
      <Footer />
      {/* <LiturgyDebugger /> */}
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('parish_token');
  return token ? children : <Navigate to="/register" />;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "schedule", element: <MassSchedule /> },
      { path: "homilies", element: <Homilies /> },
      { path: "records", element: <Records /> },
      { path: "register", element: <Register /> },
      { path: "dashboard", element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
      { path: "login", element: <Auth mode="login" /> },
      { path: "book-mass", element: <BookMass /> }
    ],
  },
  { 
    path: "admin", 
    element: (
      <AdminRoute>
        <AdminDashboard />
      </AdminRoute>
    ) 
  },
  {
    path: "admin/content", // Dedicated path for the CMS
    element: (
      <AdminRoute>
        <AdminContent />
      </AdminRoute>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}