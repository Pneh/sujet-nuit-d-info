import { useNavigate } from 'react-router-dom';
import HUD from '../components/HUD';
import AgentSmithers from '../components/AgentSmithers';
import { Monitor, Calculator, Users, BookOpen } from 'lucide-react';

const VillageMap = () => {
  const navigate = useNavigate();

  const buildings = [
    { id: 'lab', name: 'Computer Lab', icon: <Monitor size={40} />, path: '/missions', x: 20, y: 30, color: 'var(--color-liberty-blue)' },
    { id: 'workshop', name: 'Repair Shop', icon: <Calculator size={40} />, path: '/calculator', x: 50, y: 50, color: 'var(--color-community-orange)' },
    { id: 'community', name: 'Community Hall', icon: <Users size={40} />, path: '/community', x: 80, y: 30, color: 'var(--color-eco-green)' },
    { id: 'library', name: 'Knowledge Base', icon: <BookOpen size={40} />, path: '/missions', x: 50, y: 80, color: 'var(--color-sun-yellow)' },
  ];

  return (
    <div className="village-page">
      <HUD />
      <AgentSmithers />

      <div className="map-container">
        {buildings.map((b) => (
          <div
            key={b.id}
            className="building"
            style={{ top: `${b.y}%`, left: `${b.x}%`, backgroundColor: b.color }}
            onClick={() => navigate(b.path)}
          >
            <div className="icon-wrapper">{b.icon}</div>
            <span className="label">{b.name}</span>
          </div>
        ))}
      </div>

      <style>{`
        .village-page {
          min-height: 100vh;
          background-color: #e8f5e9;
          background-image: radial-gradient(#c8e6c9 1px, transparent 1px);
          background-size: 20px 20px;
          position: relative;
          overflow: hidden;
        }
        .map-container {
          width: 100%;
          height: calc(100vh - 60px);
          margin-top: 60px;
          position: relative;
        }
        .building {
          position: absolute;
          transform: translate(-50%, -50%);
          width: 120px;
          height: 120px;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          box-shadow: var(--shadow-lg);
          border: 3px solid white;
          transition: transform 0.2s;
          color: white;
        }
        .building:hover {
          transform: translate(-50%, -60%) scale(1.1);
          z-index: 10;
        }
        .label {
          margin-top: var(--spacing-xs);
          font-family: 'Bangers', cursive;
          font-size: 1.1rem;
          text-shadow: 1px 1px 0 rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default VillageMap;
