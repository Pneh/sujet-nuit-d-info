import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useGameStore from '../store/useGameStore';
import { Wrench, Terminal, Lightbulb } from 'lucide-react';

const OnboardingModal = ({ onClose }) => {
    const navigate = useNavigate();
    const { setPlayerName, setAvatar } = useGameStore();
    const [name, setName] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState('fixer');

    const handleStart = () => {
        if (!name.trim()) return;
        setPlayerName(name);
        setAvatar(selectedAvatar);
        navigate('/village');
    };

    const avatars = [
        { id: 'fixer', label: 'The Fixer', icon: <Wrench size={32} />, desc: 'Master of Hardware Repair' },
        { id: 'coder', label: 'The Coder', icon: <Terminal size={32} />, desc: 'Linux & Open Source Wizard' },
        { id: 'strategist', label: 'The Strategist', icon: <Lightbulb size={32} />, desc: 'Community & Planning Expert' },
    ];

    return (
        <div className="modal-overlay">
            <div className="modal-content card">
                <h2>Identify Yourself, Agent</h2>

                <div className="form-group">
                    <label>Codename:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your nickname..."
                        autoFocus
                    />
                </div>

                <div className="avatar-selection">
                    <label>Choose your Specialization:</label>
                    <div className="avatars-grid">
                        {avatars.map((av) => (
                            <div
                                key={av.id}
                                className={`avatar-card ${selectedAvatar === av.id ? 'selected' : ''}`}
                                onClick={() => setSelectedAvatar(av.id)}
                            >
                                <div className="icon">{av.icon}</div>
                                <h4>{av.label}</h4>
                                <small>{av.desc}</small>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="actions">
                    <button className="btn-secondary" onClick={onClose}>Cancel</button>
                    <button className="btn-primary" onClick={handleStart} disabled={!name.trim()}>
                        ENTER THE VILLAGE
                    </button>
                </div>
            </div>

            <style>{`
        .modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          backdrop-filter: blur(5px);
        }
        .modal-content {
          width: 90%;
          max-width: 600px;
          animation: slideUp 0.3s ease;
        }
        .form-group {
          margin: var(--spacing-md) 0;
        }
        input {
          width: 100%;
          padding: var(--spacing-sm);
          font-size: 1.2rem;
          border: 2px solid var(--color-text-main);
          border-radius: var(--radius-sm);
          font-family: 'Quicksand', sans-serif;
        }
        .avatars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-sm);
          margin-top: var(--spacing-sm);
        }
        .avatar-card {
          border: 2px solid #ddd;
          border-radius: var(--radius-sm);
          padding: var(--spacing-sm);
          cursor: pointer;
          text-align: center;
          transition: all 0.2s;
        }
        .avatar-card:hover {
          border-color: var(--color-liberty-blue);
        }
        .avatar-card.selected {
          border-color: var(--color-eco-green);
          background-color: #e8f8f5;
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }
        .actions {
          display: flex;
          justify-content: flex-end;
          gap: var(--spacing-md);
          margin-top: var(--spacing-lg);
        }
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
        </div>
    );
};

export default OnboardingModal;
