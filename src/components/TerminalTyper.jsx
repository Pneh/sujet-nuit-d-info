import { useState } from 'react';
import useGameStore from '../store/useGameStore';
import { Terminal, Check, X } from 'lucide-react';

const TerminalTyper = ({ onClose, onComplete }) => {
    const [input, setInput] = useState('');
    const [step, setStep] = useState(0);
    const [history, setHistory] = useState([]);
    const { updateResource, awardBadge } = useGameStore();

    const commands = [
        { cmd: 'sudo apt update', desc: 'Update package lists' },
        { cmd: 'sudo apt install linux-mint-desktop', desc: 'Install Linux Mint Desktop' },
        { cmd: 'reboot', desc: 'Restart the system' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        const currentCommand = commands[step];

        if (input.trim() === currentCommand.cmd) {
            setHistory([...history, { cmd: input, success: true }]);

            if (step === commands.length - 1) {
                // Mission complete!
                updateResource('ecoScore', 25);
                updateResource('sovereignty', 20);
                awardBadge('linux_master');
                setTimeout(() => {
                    alert('🎉 Linux installation complete! +25 Eco-Score, +20 Sovereignty');
                    onComplete && onComplete();
                }, 500);
            } else {
                setStep(step + 1);
            }
            setInput('');
        } else {
            setHistory([...history, { cmd: input, success: false }]);
            setInput('');
        }
    };

    return (
        <div className="terminal-overlay">
            <div className="terminal-window">
                <div className="terminal-header">
                    <Terminal size={20} />
                    <span>Linux Installation Terminal</span>
                    <button onClick={onClose} className="close-btn">
                        <X size={20} />
                    </button>
                </div>

                <div className="terminal-body">
                    <div className="terminal-output">
                        <p className="prompt">Welcome to the Linux Installation Wizard</p>
                        <p className="prompt">Type the commands exactly as shown:</p>
                        <br />

                        {history.map((entry, i) => (
                            <div key={i} className="history-line">
                                <span className="prompt-symbol">$</span> {entry.cmd}
                                {entry.success ?
                                    <Check size={16} color="#2ECC71" /> :
                                    <X size={16} color="#E74C3C" />
                                }
                            </div>
                        ))}

                        {step < commands.length && (
                            <div className="current-task">
                                <p className="task-desc">Step {step + 1}/{commands.length}: {commands[step].desc}</p>
                                <p className="task-hint">Type: <code>{commands[step].cmd}</code></p>
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleSubmit} className="terminal-input-form">
                        <span className="prompt-symbol">$</span>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="terminal-input"
                            autoFocus
                            placeholder="Type command here..."
                        />
                    </form>
                </div>
            </div>

            <style>{`
        .terminal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.9);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2000;
        }
        .terminal-window {
          background: #1e1e1e;
          border-radius: var(--radius-md);
          width: 90%;
          max-width: 700px;
          box-shadow: 0 0 30px rgba(46, 204, 113, 0.3);
        }
        .terminal-header {
          background: #2d2d2d;
          padding: var(--spacing-sm);
          border-radius: var(--radius-md) var(--radius-md) 0 0;
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          color: #2ECC71;
          font-family: 'Fira Code', monospace;
        }
        .terminal-body {
          padding: var(--spacing-md);
          min-height: 400px;
          color: #2ECC71;
          font-family: 'Fira Code', monospace;
          font-size: 0.95rem;
        }
        .terminal-output {
          margin-bottom: var(--spacing-md);
        }
        .prompt {
          color: #888;
          margin: 5px 0;
        }
        .history-line {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin: 5px 0;
        }
        .prompt-symbol {
          color: #2ECC71;
          font-weight: bold;
        }
        .current-task {
          margin-top: var(--spacing-md);
          padding: var(--spacing-sm);
          background: rgba(46, 204, 113, 0.1);
          border-left: 3px solid #2ECC71;
        }
        .task-desc {
          color: #F1C40F;
          margin-bottom: 5px;
        }
        .task-hint code {
          color: #3498DB;
          background: rgba(52, 152, 219, 0.1);
          padding: 2px 6px;
          border-radius: 3px;
        }
        .terminal-input-form {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          border-top: 1px solid #444;
          padding-top: var(--spacing-sm);
        }
        .terminal-input {
          flex: 1;
          background: transparent;
          border: none;
          color: #2ECC71;
          font-family: 'Fira Code', monospace;
          font-size: 1rem;
          outline: none;
        }
        .close-btn {
          margin-left: auto;
          background: transparent;
          border: none;
          color: #888;
          cursor: pointer;
        }
      `}</style>
        </div>
    );
};

export default TerminalTyper;
