import useGameStore from '../store/useGameStore';
import { Award, Shield, Leaf, Zap, Users, Trophy } from 'lucide-react';

const BadgeDisplay = () => {
    const { badges } = useGameStore();

    const allBadges = [
        { id: 'first_mission', name: 'First Steps', icon: <Award size={24} />, desc: 'Complete your first mission', color: '#F1C40F' },
        { id: 'linux_master', name: 'Linux Master', icon: <Shield size={24} />, desc: 'Install Linux on 10+ devices', color: '#3498DB' },
        { id: 'eco_warrior', name: 'Eco Warrior', icon: <Leaf size={24} />, desc: 'Reach 80+ Eco-Score', color: '#2ECC71' },
        { id: 'resistance_hero', name: 'Resistance Hero', icon: <Zap size={24} />, desc: 'Reject Agent Smithers 3 times', color: '#E67E22' },
        { id: 'community_builder', name: 'Community Builder', icon: <Users size={24} />, desc: 'Connect with 5 schools', color: '#9B59B6' },
        { id: 'champion', name: 'Champion', icon: <Trophy size={24} />, desc: 'Complete all missions', color: '#E74C3C' },
    ];

    return (
        <div className="badge-container">
            <h3>Achievements</h3>
            <div className="badges-grid">
                {allBadges.map((badge) => {
                    const earned = badges.includes(badge.id);
                    return (
                        <div
                            key={badge.id}
                            className={`badge-item ${earned ? 'earned' : 'locked'}`}
                            title={badge.desc}
                        >
                            <div className="badge-icon" style={{ color: earned ? badge.color : '#ccc' }}>
                                {badge.icon}
                            </div>
                            <span className="badge-name">{badge.name}</span>
                        </div>
                    );
                })}
            </div>

            <style>{`
        .badge-container {
          background: white;
          border-radius: var(--radius-md);
          padding: var(--spacing-md);
          box-shadow: var(--shadow-sm);
          margin-top: var(--spacing-md);
        }
        .badges-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          gap: var(--spacing-sm);
          margin-top: var(--spacing-sm);
        }
        .badge-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: var(--spacing-sm);
          border-radius: var(--radius-sm);
          background: #f8f9fa;
          transition: transform 0.2s;
          cursor: pointer;
        }
        .badge-item.earned {
          background: linear-gradient(135deg, #fff3cd 0%, #fff 100%);
          border: 2px solid #F1C40F;
        }
        .badge-item.locked {
          opacity: 0.4;
          filter: grayscale(100%);
        }
        .badge-item:hover {
          transform: translateY(-3px);
        }
        .badge-icon {
          margin-bottom: var(--spacing-xs);
        }
        .badge-name {
          font-size: 0.85rem;
          text-align: center;
          font-weight: bold;
        }
      `}</style>
        </div>
    );
};

export default BadgeDisplay;
