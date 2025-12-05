import { useState } from 'react';
import { BookOpen, X } from 'lucide-react';

const DataChip = ({ chip, onClose }) => {
    return (
        <div className="chip-overlay">
            <div className="chip-modal">
                <button className="close-btn" onClick={onClose}>
                    <X size={20} />
                </button>

                <div className="chip-header">
                    <div className="chip-icon">{chip.icon}</div>
                    <h2>{chip.title}</h2>
                </div>

                <div className="chip-content">
                    {chip.content}
                </div>
            </div>

            <style>{`
        .chip-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2000;
          backdrop-filter: blur(5px);
        }
        .chip-modal {
          background: white;
          border-radius: var(--radius-lg);
          padding: var(--spacing-xl);
          max-width: 600px;
          width: 90%;
          max-height: 80vh;
          overflow-y: auto;
          position: relative;
          animation: slideUp 0.3s ease;
        }
        .close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          background: transparent;
          border: none;
          cursor: pointer;
        }
        .chip-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
          padding-bottom: var(--spacing-md);
          border-bottom: 2px solid var(--color-eco-green);
        }
        .chip-icon {
          font-size: 3rem;
        }
        .chip-content {
          line-height: 1.8;
        }
        .chip-content h3 {
          margin-top: var(--spacing-md);
          color: var(--color-liberty-blue);
        }
        .chip-content p {
          margin: var(--spacing-sm) 0;
        }
        .chip-content ul {
          margin-left: var(--spacing-lg);
        }
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
        </div>
    );
};

const EducationalChips = () => {
    const [selectedChip, setSelectedChip] = useState(null);

    const chips = [
        {
            id: 'obsolescence',
            title: 'Planned Obsolescence',
            icon: '🗑️',
            content: (
                <>
                    <h3>What is Planned Obsolescence?</h3>
                    <p>
                        Planned obsolescence is a business strategy where products are designed to have a limited lifespan,
                        forcing consumers to buy replacements more frequently than necessary.
                    </p>
                    <h3>How Big Tech Uses It:</h3>
                    <ul>
                        <li>Software updates that slow down older devices</li>
                        <li>Non-replaceable batteries and components</li>
                        <li>Proprietary parts that can't be repaired</li>
                        <li>Forced upgrades through incompatibility</li>
                    </ul>
                    <h3>The NIRD Solution:</h3>
                    <p>
                        By using open-source software and repairable hardware, schools can extend device lifespans
                        from 3 years to 7+ years, saving money and reducing e-waste.
                    </p>
                </>
            )
        },
        {
            id: 'linux',
            title: 'Why Linux?',
            icon: '🐧',
            content: (
                <>
                    <h3>The Power of Open Source</h3>
                    <p>
                        Linux is a free, open-source operating system that gives you complete control over your computer.
                    </p>
                    <h3>Benefits for Schools:</h3>
                    <ul>
                        <li><strong>Free:</strong> No licensing fees (save thousands of euros)</li>
                        <li><strong>Lightweight:</strong> Runs fast on old hardware</li>
                        <li><strong>Secure:</strong> Less vulnerable to viruses and malware</li>
                        <li><strong>Educational:</strong> Students learn real tech skills</li>
                        <li><strong>Customizable:</strong> Adapt it to your needs</li>
                    </ul>
                    <h3>Popular Distributions:</h3>
                    <p>Linux Mint, Ubuntu, Debian - all perfect for education!</p>
                </>
            )
        },
        {
            id: 'sovereignty',
            title: 'Data Sovereignty',
            icon: '🛡️',
            content: (
                <>
                    <h3>Who Owns Your Data?</h3>
                    <p>
                        When you use "free" cloud services, you're often paying with your data. Big Tech companies
                        collect, analyze, and monetize student information.
                    </p>
                    <h3>The Risks:</h3>
                    <ul>
                        <li>Loss of privacy for students and staff</li>
                        <li>Vendor lock-in (can't switch providers easily)</li>
                        <li>Data stored in foreign countries</li>
                        <li>Targeted advertising to children</li>
                    </ul>
                    <h3>Take Back Control:</h3>
                    <p>
                        Host your own services using tools like Nextcloud (file storage), Moodle (learning platform),
                        and Jitsi (video calls). Your data stays on YOUR servers.
                    </p>
                </>
            )
        },
    ];

    return (
        <div className="chips-container">
            <h3>📚 Knowledge Base</h3>
            <p className="chips-desc">Click on a Data Chip to learn more</p>

            <div className="chips-grid">
                {chips.map((chip) => (
                    <div
                        key={chip.id}
                        className="chip-card"
                        onClick={() => setSelectedChip(chip)}
                    >
                        <div className="chip-icon-large">{chip.icon}</div>
                        <h4>{chip.title}</h4>
                    </div>
                ))}
            </div>

            {selectedChip && (
                <DataChip chip={selectedChip} onClose={() => setSelectedChip(null)} />
            )}

            <style>{`
        .chips-container {
          background: white;
          border-radius: var(--radius-md);
          padding: var(--spacing-md);
          box-shadow: var(--shadow-sm);
          margin-top: var(--spacing-md);
        }
        .chips-desc {
          color: #666;
          margin-bottom: var(--spacing-md);
        }
        .chips-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: var(--spacing-md);
        }
        .chip-card {
          background: linear-gradient(135deg, var(--color-liberty-blue), var(--color-eco-green));
          color: white;
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
          text-align: center;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: var(--shadow-sm);
        }
        .chip-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }
        .chip-icon-large {
          font-size: 3rem;
          margin-bottom: var(--spacing-sm);
        }
      `}</style>
        </div>
    );
};

export default EducationalChips;
