/**
 * Reversible AI Action Layer - Simulator Logic
 */

class ActionManager {
    constructor() {
        this.actions = [];
        this.maxActions = 50;
        this.systemIntegrity = 100;
        
        this.init();
    }

    init() {
        this.logContainer = document.getElementById('action-log');
        this.integrityDisplay = document.getElementById('system-integrity');
        this.pendingDisplay = document.getElementById('pending-rollbacks');
        this.avgScorePath = document.getElementById('avg-reversibility-path');
        this.avgScoreText = document.getElementById('avg-reversibility-text');

        // Add event listeners
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const actionType = e.currentTarget.dataset.action;
                this.executeAction(actionType);
            });
        });

        // Initialize Lucide icons
        lucide.createIcons();
    }

    actionDefinitions = {
        delete_file: {
            title: "Deleted Temporary Files",
            reversible: true,
            score: 95,
            icon: "file-minus",
            color: "success",
            undoText: "Restore Files"
        },
        send_email: {
            title: "Sent Campaign Email",
            reversible: false,
            score: 15,
            icon: "mail",
            color: "danger",
            undoText: "Unavailable"
        },
        update_db: {
            title: "Updated Database Schema",
            reversible: true,
            score: 75,
            icon: "database",
            color: "warning",
            undoText: "Rollback Migration"
        },
        deploy_code: {
            title: "Deployed to Production",
            reversible: true,
            score: 85,
            icon: "rocket",
            color: "success",
            undoText: "Rollback Deploy"
        },
        wipe_all: {
            title: "Wiped Environment State",
            reversible: false,
            score: 5,
            icon: "trash-2",
            color: "danger",
            undoText: "Irreversible"
        }
    }

    executeAction(type) {
        const def = this.actionDefinitions[type];
        if (!def) return;

        const action = {
            id: Date.now(),
            type: type,
            title: def.title,
            reversible: def.reversible,
            score: def.score,
            icon: def.icon,
            timestamp: new Date().toLocaleTimeString(),
            status: 'executed'
        };

        this.actions.unshift(action);
        if (this.actions.length > this.maxActions) {
            this.actions.pop();
        }

        this.updateUI();
        this.showToast(`Action Executed: ${def.title}`);

        // If irreversible, drop integrity
        if (!def.reversible) {
            this.systemIntegrity = Math.max(0, this.systemIntegrity - 10);
            this.updateIntegrity();
        }
    }

    undoAction(actionId) {
        const action = this.actions.find(a => a.id === actionId);
        if (!action || !action.reversible || action.status === 'undone') return;

        action.status = 'undone';
        
        // Restore integrity if it was damaged (simulation logic)
        // Note: Our current logic only drops integrity for irreversible actions, 
        // but let's say reversible ones also cause minor instability until undone.
        this.systemIntegrity = Math.min(100, this.systemIntegrity + 2);
        
        this.updateUI();
        this.updateIntegrity();
        this.showToast(`Action Reverted: ${action.title}`);
    }

    updateUI() {
        if (this.actions.length === 0) {
            this.logContainer.innerHTML = `
                <div class="empty-state">
                    <i data-lucide="activity"></i>
                    <p>No actions executed yet. Trigger an action from the control panel.</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        this.logContainer.innerHTML = '';
        this.actions.forEach(action => {
            const card = document.createElement('div');
            card.className = `action-card ${action.status === 'undone' ? 'undone' : ''} ${!action.reversible ? 'irreversible' : ''}`;
            
            const scoreCategory = action.score > 80 ? 'high' : action.score > 40 ? 'medium' : 'low';

            card.innerHTML = `
                <div class="card-main">
                    <div class="action-status-icon">
                        <i data-lucide="${action.icon}"></i>
                    </div>
                    <div class="action-info">
                        <h4>${action.title}</h4>
                        <span class="timestamp">${action.timestamp} • ${action.status.toUpperCase()}</span>
                    </div>
                </div>
                <div class="action-meta">
                    <div class="rev-score">
                        <span class="score-badge ${scoreCategory}">Score: ${action.score}%</span>
                    </div>
                    <button class="undo-btn" ${(!action.reversible || action.status === 'undone') ? 'disabled' : ''} onclick="actionManager.undoAction(${action.id})">
                        <i data-lucide="rotate-ccw"></i>
                        <span>Undo</span>
                    </button>
                </div>
            `;
            this.logContainer.appendChild(card);
        });

        // Update stats
        const pending = this.actions.filter(a => a.reversible && a.status === 'executed').length;
        this.pendingDisplay.innerText = pending;

        this.updateAverageScore();
        lucide.createIcons();
    }

    updateAverageScore() {
        if (this.actions.length === 0) return;
        
        const sum = this.actions.reduce((acc, curr) => acc + curr.score, 0);
        const avg = Math.round(sum / this.actions.length);
        
        this.avgScoreText.textContent = `${avg}%`;
        
        // Update SVG circle (stroke-dasharray based on 100)
        this.avgScorePath.style.strokeDasharray = `${avg}, 100`;
        
        // Color transition
        if (avg > 70) this.avgScorePath.style.stroke = "var(--success-color)";
        else if (avg > 40) this.avgScorePath.style.stroke = "var(--warning-color)";
        else this.avgScorePath.style.stroke = "var(--danger-color)";
    }

    updateIntegrity() {
        this.integrityDisplay.textContent = `${this.systemIntegrity}%`;
        if (this.systemIntegrity < 50) {
            this.integrityDisplay.style.color = "var(--danger-color)";
        } else if (this.systemIntegrity < 80) {
            this.integrityDisplay.style.color = "var(--warning-color)";
        } else {
            this.integrityDisplay.style.color = "var(--accent-color)";
        }
    }

    showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        
        // Inline toast styling because it's dynamic and simple
        Object.assign(toast.style, {
            background: 'var(--panel-bg)',
            backdropFilter: 'var(--glass-blur)',
            border: '1px solid var(--accent-color)',
            padding: '1rem 2rem',
            borderRadius: '12px',
            marginTop: '1rem',
            color: 'white',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            animation: 'fadeInUp 0.3s forwards'
        });

        container.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = 'fadeOutDown 0.3s forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Global fade animations for toasts if not in CSS
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeOutDown {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(20px); }
    }
    #toast-container {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        display: flex;
        flex-direction: column;
        z-index: 1000;
    }
`;
document.head.appendChild(style);

// Instantiate
const actionManager = new ActionManager();
window.actionManager = actionManager; // For onclick handler
