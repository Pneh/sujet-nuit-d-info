import HUD from '../components/HUD';
import BadgeDisplay from '../components/BadgeDisplay';
import TerminalTyper from '../components/TerminalTyper';
import EducationalChips from '../components/EducationalChips';
import useGameStore from '../store/useGameStore';
import { CheckCircle, Circle } from 'lucide-react';
import { useState } from 'react';

const Missions = () => {
    const { completedMissions, completeMission, updateResource, awardBadge, badges } = useGameStore();
    const [showTerminal, setShowTerminal] = useState(false);

    const missions = [
        {
            id: 'm1',
            title: 'Audit the Lab',
            desc: 'Inspect the 30 computers in the main lab.',
            reward: { eco: 10, sov: 5 },
            type: 'tutorial'
        },
        {
            id: 'm2',
            title: 'Install Linux Mint',
            desc: 'Replace Windows 7 on the library PCs.',
            reward: { eco: 20, sov: 15 },
            type: 'action'
        },
        {
            id: 'm3',
            title: 'Repair Workshop',
            desc: 'Fix 5 broken screens instead of buying new ones.',
            reward: { eco: 30, sov: 10 },
            type: 'repair'
        },
    ];

    const handleComplete = (mission) => {
        if (completedMissions.includes(mission.id)) return;

        // Special handling for Linux mission
        if (mission.id === 'm2') {
            setShowTerminal(true);
            return;
        }

        completeMission(mission.id);
        updateResource('ecoScore', mission.reward.eco);
        updateResource('sovereignty', mission.reward.sov);

        // Award badges
        if (completedMissions.length === 0) {
            awardBadge('first_mission');
        }
        if (completedMissions.length + 1 === missions.length) {
            awardBadge('champion');
        }

        alert(`Mission Completed! +${mission.reward.eco} Eco-Score`);
    };

    const handleTerminalComplete = () => {
        completeMission('m2');
        setShowTerminal(false);
    };

    return (
        <div className="page-container">
            <HUD />
            <div className="container" style={{ marginTop: '80px' }}>
                <h1>Mission Log</h1>

                <div className="missions-list">
                    {missions.map((m) => {
                        const isDone = completedMissions.includes(m.id);
                        return (
                            <div key={m.id} className={`card mission-card ${isDone ? 'done' : ''}`}>
                                <div className="mission-header">
                                    <h3>{m.title}</h3>
                                    <span className="badge">{m.type}</span>
                                </div>
                                <p>{m.desc}</p>
                                <div className="rewards">
                                    <small>🌱 +{m.reward.eco} Eco</small>
                                    <small>🛡️ +{m.reward.sov} Sov</small>
                                </div>
                                <button
                                    className={`btn-${isDone ? 'secondary' : 'primary'}`}
                                    onClick={() => handleComplete(m)}
                                    disabled={isDone}
                                >
                                    {isDone ? 'Completed' : 'Start Mission'}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>

            <BadgeDisplay />
            <EducationalChips />

            {showTerminal && (
                <TerminalTyper
                    onClose={() => setShowTerminal(false)}
                    onComplete={handleTerminalComplete}
                />
            )}

            <style>{`
        .missions-list {
          display: grid;
          gap: var(--spacing-md);
          margin-top: var(--spacing-md);
        }
        .mission-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s;
        }
        .mission-card.done {
          opacity: 0.7;
          background-color: #f0f0f0;
        }
        .mission-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }
        .badge {
          background: #eee;
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 0.8rem;
          text-transform: uppercase;
        }
        .rewards {
          display: flex;
          gap: var(--spacing-md);
          color: #666;
        }
      `}</style>
        </div>
    );
};

export default Missions;
