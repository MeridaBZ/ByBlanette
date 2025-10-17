import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";

// Componentes
import Header from "./components/Header";
import About from "./pages/About";
import Promotions from "./components/Promotions";
import Testimonios from "./components/Testimonios";
import Recetarios from "./components/Recetarios";
import ContactForm from "./components/ContactForm";

// Páginas
import Products from "./pages/Products";
import Recipes from "./pages/Recipes";
import { CartPage } from "./pages/CartPage";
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
      {/*CartProvider */}
      <CartProvider>
        <NavBar />

        <Routes>
          {/* Home*/}
          <Route path="/" element={<Home />} />

          {/* Página de productos */}
          <Route path="/products" element={<Products />} />

          {/* Página de recetarios */}
          <Route path="/recipes" element={<Recipes />} />

          <Route path="/products/:id" element={<ProductDetail />} />

          {/* Página de carrito */}
          <Route path="/cartdetail" element={<CartPage />} />

          {/* Página de contacto */}
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </CartProvider>
    </Router>
  );
}

export default App;
