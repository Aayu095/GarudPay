<div align="center">

# 🛡️ Garudpay Escrow

### **The Undo Button for Payments & Crypto**

*Stop scams before they happen. Get your money back if they do.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Built with Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![Expo](https://img.shields.io/badge/Expo-54-blue)](https://expo.dev/)
[![Python](https://img.shields.io/badge/Python-3.10-green)](https://python.org/)

</div>

---

## 📖 The Story: Why We Built Garudpay Escrow

**₹18,000 lost in exactly 3 seconds.** 

That's the painful reality of what happened to a user named Vinayak. A scammer sent him a mere ₹1 to build trust, fabricated a story about a "mistaken transfer," and tricked him into returning ₹18,000. 

This is known as **Authorized Push Payment (APP) fraud** — the fastest-growing financial crime in both traditional finance and Web3. The fundamental flaw? **Payments are instantaneous and irreversible.** Once you hit "Send," the money belongs to the scammer. The anxiety, the dread, and the sheer helplessness that follows is something nobody should experience.

We realized that education isn't enough. People are manipulated in moments of panic. **We needed a systemic solution.**

**Enter Garudpay Escrow.**

---

## ⚡ The Solution

Garudpay Escrow is an **AI-powered payment layer** that acts as an intelligent buffer between you and the recipient. It fundamentally changes the nature of transactions by giving you the one thing you desperately need in a moment of panic: **time to think.**

### The 3-Step Scam Prevention Protocol

```mermaid
graph TD;
    A[💸 User Initiates Transfer] --> B{🔍 AI Scans Transaction};
    B -- Safe Pattern --> C[✅ Instant Transfer];
    B -- Suspicious Pattern --> D[🔒 Money Locked in Smart Vault];
    D --> E[⏱️ Time-Locked Window 4-24 hrs];
    E -- Scammer Exposed / User Recalls --> F[♻️ Instant Full Refund];
    E -- User Confirms Legitimacy --> C;
```

**1. 🔍 AI Scans Every Transaction (The Sentinel)**
Before a single satoshi or rupee leaves your account, our locally-hosted AI analyzes the transaction for known attack vectors like "Penny Drops," fresh wallets, and urgency signals.

**2. 🔒 Suspicious? Money Goes to Vault (The Escrow)**
If a transaction smells phishy, the funds are *not* blocked entirely (which causes friction). Instead, they are routed to a secure, time-locked Ethereum smart contract—our Vault. 

**3. ⏱️ You Have Time to Recall (The Undo Button)**
With the funds safely in escrow, the user is granted a 4 to 24-hour cooling-off period. In this window, you can click the magical **"Undo"** button and instantly retrieve your funds—no intermediaries, no customer support queues, just a trustless refund.

---

## ✨ Key Technical Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Fraud Detection** | Real-time pattern recognition trained on thousands of scam typologies, running locally via FastAPI. |
| 🔐 **Smart Vault System** | A robust, autonomous time-locked escrow powered by Solidity smart contracts. |
| 📱 **Mobile-First UX** | Native iOS/Android app built with React Native for frictionless, biometric-secured access. |
| ⚡ **Instant Recall** | The "Undo" button—a gas-optimized emergency retrieval function for high-risk transactions. |
| 🌍 **Universal Integration** | Designed to work alongside any wallet, perfectly optimized for modern blockchains. |

---

## 🏗️ Architecture & Tech Stack

Our system is composed of four distinct layers, each engineered for maximum security and minimum latency:

<div align="center">

| Layer | Core Technology | Role |
|-------|-----------|------|
| **Frontend Dashboard** | Next.js 16, React 19, TailwindCSS | Web-based vault management and analytics |
| **Mobile Wallet** | React Native (Expo 54), TypeScript | The daily driver for sending and interacting with the escrow |
| **AI Threat Engine** | Python 3.10, FastAPI, LangChain | The brain determining transaction risk scores |
| **Blockchain Escrow** | Solidity, Hardhat, ethers.js | The immutable, transparent vault holding the funds |

</div>

---

## 🚀 Quick Start & Installation

Whether you are a developer looking to contribute, or a hackathon judge jumping into the code, here is how you get started.

### ⚠️ Prerequisites
- **Node.js 18+** 
- **Python 3.10+** 
- **Expo Go** (For mobile testing)

### 📱 Testing the Mobile App (Primary Experience)

```bash
# 1. Clone the repository
git clone https://github.com/MSAbhishek22/GarudpayEscrow.git
cd GarudpayEscrow/mobile

# 2. Install dependencies
npm install

# 3. Start the mobile app
npx expo start --tunnel
```
*Scan the generated QR code with your Expo Go app to experience the wallet interface natively.*

### 🌐 Running the Web Dashboard

```bash
cd GarudpayEscrow/web
npm install
npm run dev
```
*Visit http://localhost:3000 to interact with the Vault Management dashboard.*

### 🤖 Running the AI Backend (Optional Debug Mode)

```bash
cd GarudpayEscrow/backend
pip install -r requirements.txt
python main.py
```
*The Threat Engine API will be available at http://localhost:8000.*

---

## 📂 Repository Structure

```
GarudpayEscrow/
├── web/              # Next.js web application for Vault Management
├── mobile/           # React Native wallet app (The primary user interface)
├── backend/          # Python AI engine for transaction pattern analysis
├── contracts/        # Solidity smart contracts for the Time-locked Escrow
└── README.md         # You are here
```

---

## 🤝 Contributing

We believe that stopping scams is a community effort. If you have an idea to improve the AI models, gas efficiency of the contracts, or the UX of the apps, we want your PR!

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/NextGenFeature`)
3. Commit your changes (`git commit -m 'Add NextGenFeature'`)
4. Push to the branch (`git push origin feature/NextGenFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Made with ❤️ by Team Garudpay**

*Protecting your transactions, giving you the power of Undo.*

</div>
