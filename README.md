# Reversible AI Action Layer (Day 08)

An interactive simulator demonstrating a safety layer for autonomous AI actions. This project illustrates how AI agents can perform tasks while maintaining a full history and rollback capability, mitigating the risk of irreversible autonomous mistakes.

## 🌟 Features

- **Action Simulation:** Trigger various AI actions ranging from benign (file deletion) to critical (database updates).
- **Undo Mechanism:** Instantly rollback reversible actions to restore the previous state.
- **Reversibility Scoring:** Each action is assigned a safety score (0-100) indicating how easily it can be undone.
- **System Integrity Monitoring:** Track the overall health and "entropy" of the system as actions are performed.
- **Timeline View:** A clean, chronologically ordered log of all system activities.

## 🛠️ Technology Stack

- **HTML5:** Semantic structure.
- **CSS3:** Glassmorphism, CSS Grid/Flexbox, Custom Animations.
- **JavaScript:** Action state management and dynamic UI updates.
- **Lucide Icons:** Premium iconography.

## 🚀 Deployment

Designed to be hosted on **Hugging Face Spaces** for a quick and accessible live demonstration.

## 🧠 Core Concept

The "Action Layer" acts as a proxy between the AI's intent and the final execution. By wrapping every autonomous action in a "reversible transaction," we provide a safety net for human operators or automated supervisors to intervene when an AI deviates from expected behavior.
