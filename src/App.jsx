import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import VillageMap from './pages/VillageMap';
import Calculator from './pages/Calculator';
import Missions from './pages/Missions';
import Community from './pages/Community';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/village" element={<VillageMap />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/missions" element={<Missions />} />
          <Route path="/community" element={<Community />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
