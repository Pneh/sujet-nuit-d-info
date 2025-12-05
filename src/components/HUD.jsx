import useGameStore from '../store/useGameStore';
import { Euro, Leaf, Shield } from 'lucide-react';

const HUD = () => {
    const { resources, player } = useGameStore();

    return (
        <div className="hud-container">
            <div className="player-info">
                <span className="avatar-icon">
                    {player.avatar === 'fixer' && '🔧'}
                    {player.avatar === 'coder' && '💻'}
                    {player.avatar === 'strategist' && '💡'}
                </span>
                <span className="player-name">{player.name || 'Agent'}</span>
            </div>

            <div className="resources">
                <div className="resource-item">
                    <Euro size={20} color="#F1C40F" />
                    <span>{resources.budget} €</span>
                </div>
                <div className="resource-item">
                    <Leaf size={20} color="#2ECC71" />
                    <span>{resources.ecoScore} / 100</span>
                </div>
                <div className="resource-item">
                    <Shield size={20} color="#3498DB" />
                    <span>{resources.sovereignty} %</span>
                </div>
            </div>

            <style>{`
        .hud-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 60px;
          background: white;
          box-shadow: var(--shadow-sm);
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 var(--spacing-md);
          z-index: 100;
          border-bottom: 2px solid var(--color-text-main);
        }
        .player-info {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-weight: bold;
          font-size: 1.2rem;
        }
        .resources {
          display: flex;
          gap: var(--spacing-lg);
        }
        .resource-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          font-family: 'Fira Code', monospace;
          font-weight: bold;
        }
      `}</style>
        </div>
    );
};

export default HUD;
