import { useState, useEffect } from 'react';
import useGameStore from '../store/useGameStore';
import { AlertTriangle, X } from 'lucide-react';

const AgentSmithers = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentOffer, setCurrentOffer] = useState(null);
    const { updateResource, awardBadge } = useGameStore();
    const [rejectCount, setRejectCount] = useState(0);

    const offers = [
        {
            id: 'offer1',
            title: 'Special Discount!',
            message: 'Why waste time repairing old hardware? Buy our new tablets at 10% off!',
            accept: { budget: -3000, sovereignty: -20, eco: -15 },
            reject: { sovereignty: 10 }
        },
        {
            id: 'offer2',
            title: 'Cloud Migration',
            message: 'Stop managing your own servers. Move everything to our cloud for just €500/month!',
            accept: { budget: -500, sovereignty: -30, eco: -5 },
            reject: { sovereignty: 15 }
        },
        {
            id: 'offer3',
            title: 'Upgrade Now!',
            message: 'Your computers are outdated. Replace them all with our latest models!',
            accept: { budget: -5000, sovereignty: -25, eco: -20 },
            reject: { sovereignty: 20 }
        },
    ];

    useEffect(() => {
        // Random pop-up every 30-60 seconds
        const interval = setInterval(() => {
            if (Math.random() > 0.5) {
                const randomOffer = offers[Math.floor(Math.random() * offers.length)];
                setCurrentOffer(randomOffer);
                setIsVisible(true);
            }
        }, 45000); // 45 seconds

        return () => clearInterval(interval);
    }, []);

    const handleAccept = () => {
        if (!currentOffer) return;

        Object.entries(currentOffer.accept).forEach(([key, value]) => {
            if (key === 'budget') updateResource('budget', value);
            if (key === 'sovereignty') updateResource('sovereignty', value);
            if (key === 'eco') updateResource('ecoScore', value);
        });

        setIsVisible(false);
        alert('⚠️ You accepted Goliath Corp\'s offer. Your sovereignty decreased!');
    };

    const handleReject = () => {
        if (!currentOffer) return;

        Object.entries(currentOffer.reject).forEach(([key, value]) => {
            if (key === 'sovereignty') updateResource('sovereignty', value);
        });

        const newCount = rejectCount + 1;
        setRejectCount(newCount);

        if (newCount >= 3) {
            awardBadge('resistance_hero');
        }

        setIsVisible(false);
        alert('✊ You rejected Goliath Corp! Your sovereignty increased!');
    };

    if (!isVisible || !currentOffer) return null;

    return (
        <div className="smithers-overlay">
            <div className="smithers-modal">
                <button className="close-btn" onClick={() => setIsVisible(false)}>
                    <X size={20} />
                </button>

                <div className="smithers-header">
                    <AlertTriangle size={32} color="#E74C3C" />
                    <h3>Agent Smithers from Goliath Corp</h3>
                </div>

                <div className="smithers-content">
                    <h4>{currentOffer.title}</h4>
                    <p>{currentOffer.message}</p>
                </div>

                <div className="smithers-actions">
                    <button className="btn-danger" onClick={handleAccept}>
                        Accept Offer
                    </button>
                    <button className="btn-primary" onClick={handleReject}>
                        Reject & Resist
                    </button>
                </div>
            </div>

            <style>{`
        .smithers-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2000;
          animation: fadeIn 0.3s ease;
        }
        .smithers-modal {
          background: white;
          border-radius: var(--radius-md);
          padding: var(--spacing-lg);
          max-width: 500px;
          width: 90%;
          position: relative;
          border: 3px solid var(--color-alert-red);
          animation: shake 0.5s ease;
        }
        .close-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          background: transparent;
          border: none;
          cursor: pointer;
        }
        .smithers-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-md);
          padding-bottom: var(--spacing-sm);
          border-bottom: 2px solid #eee;
        }
        .smithers-content {
          margin: var(--spacing-md) 0;
        }
        .smithers-actions {
          display: flex;
          gap: var(--spacing-md);
          margin-top: var(--spacing-lg);
        }
        .btn-danger {
          flex: 1;
          background-color: var(--color-alert-red);
          color: white;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--radius-md);
          font-size: 1.1rem;
          font-family: 'Bangers', cursive;
          box-shadow: var(--shadow-3d);
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
      `}</style>
        </div>
    );
};

export default AgentSmithers;
