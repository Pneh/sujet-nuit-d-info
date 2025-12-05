import { useState } from 'react';
import HUD from '../components/HUD';
import { Calculator as CalcIcon, Trash2, RefreshCw, TrendingDown } from 'lucide-react';

const Calculator = () => {
    const [devices, setDevices] = useState(100);
    const [price, setPrice] = useState(500);
    const [lifespan, setLifespan] = useState(3);

    const calculateCosts = () => {
        const years = 10;
        // Goliath: Replace every 'lifespan' years
        const replacements = Math.floor(years / lifespan);
        const goliathCost = devices * price * (1 + replacements);
        const goliathWaste = devices * 2.5 * (1 + replacements); // kg of e-waste

        // NIRD: Keep for 7 years (repair/linux), replace once
        const nirdReplacements = Math.floor(years / 7);
        const nirdCost = devices * price * (1 + nirdReplacements) + (devices * 50); // +50€ maintenance
        const nirdWaste = devices * 2.5 * (1 + nirdReplacements);

        return {
            goliath: { cost: goliathCost, waste: goliathWaste },
            nird: { cost: nirdCost, waste: nirdWaste },
            savings: goliathCost - nirdCost
        };
    };

    const results = calculateCosts();

    return (
        <div className="page-container">
            <HUD />
            <div className="content-wrapper">
                <div className="calculator-card card">
                    <div className="header">
                        <CalcIcon size={32} color="var(--color-community-orange)" />
                        <h2>Obsolescence Simulator</h2>
                    </div>

                    <div className="grid-layout">
                        <div className="inputs">
                            <h3>Parameters</h3>
                            <div className="input-group">
                                <label>Number of Devices</label>
                                <input
                                    type="number"
                                    value={devices}
                                    onChange={(e) => setDevices(Number(e.target.value))}
                                />
                            </div>
                            <div className="input-group">
                                <label>Price per Unit (€)</label>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(Number(e.target.value))}
                                />
                            </div>
                            <div className="input-group">
                                <label>Current Lifespan (Years)</label>
                                <input
                                    type="range"
                                    min="2" max="5"
                                    value={lifespan}
                                    onChange={(e) => setLifespan(Number(e.target.value))}
                                />
                                <span>{lifespan} years</span>
                            </div>
                        </div>

                        <div className="results">
                            <h3>10-Year Projection</h3>

                            <div className="comparison">
                                <div className="scenario goliath">
                                    <h4>🔴 The Goliath Way</h4>
                                    <p className="big-number">€{results.goliath.cost.toLocaleString()}</p>
                                    <p className="waste"><Trash2 size={16} /> {results.goliath.waste} kg e-waste</p>
                                </div>

                                <div className="scenario nird">
                                    <h4>🟢 The NIRD Way</h4>
                                    <p className="big-number">€{results.nird.cost.toLocaleString()}</p>
                                    <p className="waste"><RefreshCw size={16} /> {results.nird.waste} kg e-waste</p>
                                </div>
                            </div>

                            <div className="savings-alert">
                                <TrendingDown size={24} />
                                <span>You could save <strong>€{results.savings.toLocaleString()}</strong>!</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .page-container {
          min-height: 100vh;
          background-color: var(--color-bg-paper);
          padding-top: 80px;
        }
        .content-wrapper {
          max-width: 900px;
          margin: 0 auto;
          padding: var(--spacing-md);
        }
        .calculator-card {
          padding: var(--spacing-lg);
        }
        .header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-lg);
          border-bottom: 2px solid #eee;
          padding-bottom: var(--spacing-sm);
        }
        .grid-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-xl);
        }
        .input-group {
          margin-bottom: var(--spacing-md);
        }
        .input-group label {
          display: block;
          margin-bottom: var(--spacing-xs);
          font-weight: bold;
        }
        input[type="number"] {
          width: 100%;
          padding: var(--spacing-sm);
          border: 2px solid #ddd;
          border-radius: var(--radius-sm);
          font-size: 1.1rem;
        }
        .comparison {
          display: flex;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-md);
        }
        .scenario {
          flex: 1;
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          background: #f8f9fa;
        }
        .scenario.goliath { border-left: 4px solid var(--color-alert-red); }
        .scenario.nird { border-left: 4px solid var(--color-eco-green); }
        
        .big-number {
          font-size: 1.5rem;
          font-weight: bold;
          font-family: 'Fira Code', monospace;
          margin: var(--spacing-sm) 0;
        }
        .waste {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #666;
          font-size: 0.9rem;
        }
        .savings-alert {
          background-color: var(--color-sun-yellow);
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          font-size: 1.2rem;
          box-shadow: var(--shadow-sm);
        }
        @media (max-width: 768px) {
          .grid-layout { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
};

export default Calculator;
