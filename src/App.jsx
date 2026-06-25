import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import AboutAuthor from './pages/AboutAuthor.jsx';
import AboutBook from './pages/AboutBook.jsx';
import BookDetail from './pages/BookDetail.jsx';
import Trailer from './pages/Trailer.jsx';
import Contact from './pages/Contact.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-ink text-cream">
      <Header />
       <ScrollToTop />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-author" element={<AboutAuthor />} />
          <Route path="/about-book" element={<AboutBook />} />
          <Route path="/book-detail" element={<BookDetail />} />
          <Route path="/trailer" element={<Trailer />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
