import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { DrivePage } from './pages/DrivePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="article/:id" element={<DrivePage />} />
          <Route path="*" element={<NavigateToHome />} />
        </Route>
      </Routes>
    </Router>
  );
}

function NavigateToHome() {
  return <div className="p-20 text-center font-serif text-2xl">404 - Page Not Found</div>;
}
