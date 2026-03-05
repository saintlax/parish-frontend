import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import MassSchedule from './pages/MassSchedule';
import Homilies from './pages/Homilies';

// This Layout component ensures the Navbar/Footer are always present
const RootLayout = () => (
  <div className="min-h-screen bg-stone-50 flex flex-col">
    <Navbar />
    <main className="flex-grow">
      {/* Outlet is where the child pages (Home, Mass, etc.) render */}
      <Outlet /> 
    </main>
    <Footer />
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "schedule", element: <MassSchedule /> },
      { path: "homilies", element: <Homilies /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}