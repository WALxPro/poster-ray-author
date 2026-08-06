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

// Pages that DON'T show the shared Header/Footer.
function BareLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-ink text-cream">
      <ScrollToTop />
      <main className="flex-1">{children}</main>
    </div>
  );
}

// Pages that DO show the shared Header/Footer.
function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-ink text-cream">
      <Header />
      <ScrollToTop />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* No header on the book detail page */}
      <Route
        path="/book/:bookId"
        element={
          <BareLayout>
            <BookDetail />
          </BareLayout>
        }
      />

      {/* Everything else keeps the header */}
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />
      <Route
        path="/about-author"
        element={
          <MainLayout>
            <AboutAuthor />
          </MainLayout>
        }
      />
      <Route
        path="/about-book"
        element={
          <MainLayout>
            <AboutBook />
          </MainLayout>
        }
      />
      <Route
        path="/trailer"
        element={
          <MainLayout>
            <Trailer />
          </MainLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <MainLayout>
            <Contact />
          </MainLayout>
        }
      />
    </Routes>
  );
}