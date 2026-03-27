
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/HomePage';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Products from './pages/Products';
import Locations from './pages/Locations';
import Quality from './pages/Quality';
import Quote from './pages/Quote';
import NotFound from './pages/NotFound';

// Layouts and Route Guards
import ClientLayout from './components/ClientLayout';
import AdminLayout from './components/admin/AdminLayout'; // Corrected import path
import ClientRoute from './components/ClientRoute';

// Client-facing pages
import ClientDashboard from './pages/client/ClientDashboard';
import OrderHistory from './pages/client/OrderHistory';
import Profile from './pages/client/Profile';

const App = () => {
  return (
    <Router future={{ v7_relativeSplatPath: true }}>
      <Routes>
        {/* Public facing routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="services" element={<Services />} />
          <Route path="locations" element={<Locations />} />
          <Route path="quality" element={<Quality />} />
          <Route path="contact" element={<Contact />} />
          <Route path="quote" element={<Quote />} />
          <Route path="login" element={<Login />} />
        </Route>

        {/* Client-facing routes */}
        <Route path="/client" element={<ClientLayout />}>
          <Route element={<ClientRoute />}>
            <Route path="dashboard" element={<ClientDashboard />} />
            <Route path="orders" element={<OrderHistory />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route element={<ProtectedRoute />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            {/* Add other admin routes here */}
          </Route>
        </Route>

        {/* Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
