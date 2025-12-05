import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Cpu, Users } from 'lucide-react';
import OnboardingModal from '../components/OnboardingModal';

const LandingPage = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <header className="hero">
                <div className="container flex-center flex-column">
                    <h1 className="title">L'AVANT-POSTE</h1>
                    <h2 className="subtitle">Le Village Numérique Résistant</h2>
                    <p className="pitch">
                        Goliath Corp wants to lock down your school.
                        Will you upgrade the hardware, or upgrade your mindset?
                    </p>
                    <button
                        className="btn-primary start-btn"
                        onClick={() => setShowModal(true)}
                    >
                        REJOINDRE LA RÉSISTANCE
                    </button>
                </div>
            </header>

            {/* Features Grid */}
            <section className="features container">
                <div className="card feature-card">
                    <Shield size={48} color="var(--color-eco-green)" />
                    <h3>Résistance</h3>
                    <p>Fight against planned obsolescence and proprietary locks.</p>
                </div>
                <div className="card feature-card">
                    <Cpu size={48} color="var(--color-liberty-blue)" />
                    <h3>Souveraineté</h3>
                    <p>Take back control of your data and infrastructure.</p>
                </div>
                <div className="card feature-card">
                    <Users size={48} color="var(--color-community-orange)" />
                    <h3>Communauté</h3>
                    <p>Join a federation of schools building a sustainable future.</p>
                </div>
            </section>

            {/* Onboarding Modal */}
            {showModal && <OnboardingModal onClose={() => setShowModal(false)} />}

            <style>{`
        .landing-page {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--color-bg-cream) 0%, var(--color-bg-paper) 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .hero {
          text-align: center;
          padding: var(--spacing-xl) 0;
          margin-top: var(--spacing-xl);
        }
        .title {
          font-size: 4rem;
          color: var(--color-eco-dark);
          text-shadow: 2px 2px 0 var(--color-text-main);
          margin-bottom: var(--spacing-xs);
        }
        .subtitle {
          font-size: 2rem;
          color: var(--color-liberty-blue);
          margin-bottom: var(--spacing-md);
        }
        .pitch {
          font-size: 1.2rem;
          max-width: 600px;
          margin-bottom: var(--spacing-lg);
        }
        .start-btn {
          font-size: 1.5rem;
          padding: var(--spacing-md) var(--spacing-xl);
          animation: pulse 2s infinite;
        }
        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-md);
          width: 100%;
          margin-top: var(--spacing-xl);
        }
        .feature-card {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-sm);
        }
        .flex-column {
          flex-direction: column;
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
      `}</style>
        </div>
    );
};

export default LandingPage;
