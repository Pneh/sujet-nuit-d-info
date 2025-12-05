import HUD from '../components/HUD';
import { MapPin, Trophy, Medal, Award } from 'lucide-react';

const Community = () => {
  const leaderboard = [
    { rank: 1, school: 'Lycée des Cèdres', ecoScore: 95, location: 'Paris', icon: '🥇' },
    { rank: 2, school: 'Collège Victor Hugo', ecoScore: 88, location: 'Lyon', icon: '🥈' },
    { rank: 3, school: 'École Numérique Libre', ecoScore: 82, location: 'Marseille', icon: '🥉' },
    { rank: 4, school: 'Lycée Jean Moulin', ecoScore: 76, location: 'Toulouse', icon: '🏅' },
    { rank: 5, school: 'Collège Résistance', ecoScore: 71, location: 'Bordeaux', icon: '🏅' },
  ];

  return (
    <div className="page-container">
      <HUD />
      <div className="container" style={{ marginTop: '80px' }}>
        <h1>🌍 The Federation</h1>
        <p>Schools united in the resistance against Big Tech</p>

        <div className="leaderboard-section">
          <div className="section-header">
            <Trophy size={32} color="var(--color-sun-yellow)" />
            <h2>Hall of Fame</h2>
          </div>

          <div className="leaderboard">
            {leaderboard.map((entry) => (
              <div key={entry.rank} className={`leaderboard-entry rank-${entry.rank}`}>
                <div className="rank-badge">{entry.icon}</div>
                <div className="school-info">
                  <h3>{entry.school}</h3>
                  <small><MapPin size={14} /> {entry.location}</small>
                </div>
                <div className="eco-score">
                  <span className="score-value">{entry.ecoScore}</span>
                  <small>Eco-Score</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card map-placeholder">
          <div className="map-bg">
            <MapPin size={32} color="var(--color-alert-red)" style={{ position: 'absolute', top: '40%', left: '30%' }} />
            <MapPin size={32} color="var(--color-eco-green)" style={{ position: 'absolute', top: '60%', left: '70%' }} />
            <MapPin size={32} color="var(--color-liberty-blue)" style={{ position: 'absolute', top: '20%', left: '50%' }} />
          </div>
          <div className="map-overlay">
            <h3>Join the Network!</h3>
            <p>5 schools joined this week</p>
            <button className="btn-primary">Add Your School</button>
          </div>
        </div>
      </div>

      <style>{`
        .leaderboard-section {
          margin: var(--spacing-xl) 0;
        }
        .section-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-md);
        }
        .leaderboard {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-xl);
        }
        .leaderboard-entry {
          background: white;
          border-radius: var(--radius-md);
          padding: var(--spacing-md);
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s;
          border-left: 4px solid #ddd;
        }
        .leaderboard-entry:hover {
          transform: translateX(5px);
        }
        .leaderboard-entry.rank-1 {
          border-left-color: #FFD700;
          background: linear-gradient(to right, #FFF9E6, white);
        }
        .leaderboard-entry.rank-2 {
          border-left-color: #C0C0C0;
        }
        .leaderboard-entry.rank-3 {
          border-left-color: #CD7F32;
        }
        .rank-badge {
          font-size: 2rem;
          min-width: 50px;
          text-align: center;
        }
        .school-info {
          flex: 1;
        }
        .school-info h3 {
          margin: 0;
          font-size: 1.2rem;
        }
        .school-info small {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #666;
        }
        .eco-score {
          text-align: center;
          padding: var(--spacing-sm);
          background: var(--color-eco-green);
          color: white;
          border-radius: var(--radius-sm);
          min-width: 80px;
        }
        .score-value {
          display: block;
          font-size: 1.5rem;
          font-weight: bold;
          font-family: 'Fira Code', monospace;
        }
        .map-placeholder {
          height: 400px;
          position: relative;
          background-color: #e3f2fd;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .map-bg {
          width: 100%;
          height: 100%;
          opacity: 0.5;
        }
        .map-overlay {
          position: absolute;
          background: white;
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
          text-align: center;
          box-shadow: var(--shadow-lg);
        }
      `}</style>
    </div>
  );
};

export default Community;
