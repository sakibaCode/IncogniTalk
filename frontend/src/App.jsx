import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import PublicProfile from './pages/PublicProfile';

function App() {
  return (
    <Router>
      <div className="min-h-screen relative selection:bg-primary/10 bg-floral">
        <div className="relative z-10 mx-auto">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/:username/dashboard" element={<Dashboard />} />
            <Route path="/:username" element={<PublicProfile />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
