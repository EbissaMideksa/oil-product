import React from 'react';
import './App.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Common Components
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';

// Homepage Sections
import Home from './Components/Home/Home';
import Desc from './Components/Details/Desc';
import Product from './Components/Product page/Product';
import Testimonial from './Components/Testimonials/Testimonial';

// Pages for routing
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <Desc />
              <Product />
              <Testimonial />
            </>
          }
        />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
