import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./components/Header";
import About from "./pages/About";
import Promotions from "./components/Promotions";
import Testimonios from "./components/Testimonios";
import Recetarios from "./components/Recetarios";
import ContactForm from "./components/ContactForm";

import ProtectedRoute from "./Router/ProtectedRoute";
import AdminRoute from "./Router/AdminRoute";

import Products from "./pages/Products";
import Recipes from "./pages/Recipes";
import CartPage from "./pages/CartPage";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AdminForm from "./pages/AdminForm";
import AdminItemEdit from "./pages/AdminItemEdit";
import ProductDetail from "./pages/ProductDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const Home = () => (
  <>
    <Header />
    <About />
    <Promotions />
    <Testimonios />
    <Recetarios />
    <ContactForm />
  </>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <NavBar />
            <ToastContainer position="top-right" autoClose={2000} />

          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/create"
              element={
                <AdminRoute>
                  <AdminForm />
                </AdminRoute>
              }
            />

            <Route
              path="/admin/edit/:id"
              element={
                <AdminRoute>
                  <AdminItemEdit />
                </AdminRoute>
              }
            />

            <Route path="/" element={<Home />} />

            <Route path="/products" element={<Products />} />

            <Route path="/recipes" element={<Recipes />} />

            <Route path="/products/:id" element={<ProductDetail />} />

            <Route
              path="/cartdetail"
              element={
                <ProtectedRoute>
                  <CartPage />
                </ProtectedRoute>
              }
            />

            <Route path="/contact" element={<Contact />} />

            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
