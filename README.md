# BankaApp — Application de Simulation Bancaire

Une application mobile React Native / Expo simulant la gestion de comptes bancaires avec opérations de débit, crédit et virement.

## Fonctionnalités

- **Tableau de bord** — Vue d'ensemble du patrimoine total et liste des comptes
- **Détail d'un compte** — Consultation du solde, historique des opérations
- **Débit / Crédit** — Ajout d'opérations avec validation et confirmation
- **Virement** — Transfert d'argent entre comptes avec rejet si solde insuffisant
- **Historique global** — Toutes les transactions triées par date
- **Réinitialisation** — Remise à zéro des comptes (état initial)

## Technologies

- **Framework** — React Native via Expo SDK 56
- **Navigation** — React Navigation (Stack + Bottom Tabs)
- **État** — `useState` avec passage de props
- **Langage** — JavaScript (ES6+)

## Structure du projet

```
banka-app/
├── App.js                     ← Point d'entrée + navigation + état global
├── src/
│   ├── data/accounts.js       ← Données initiales des 3 comptes
│   ├── theme/colors.js        ← Constantes de couleurs
│   ├── components/
│   │   ├── AccountCard.js     ← Carte réutilisable d'un compte
│   │   └── TransactionItem.js ← Ligne réutilisable d'opération
│   └── screens/
│       ├── DashboardScreen.js    ← Liste des comptes + solde total
│       ├── AccountDetailScreen.js← Détail et opérations débit/crédit
│       ├── TransferScreen.js     ← Formulaire de virement
│       └── HistoryScreen.js      ← Historique global
└── assets/
```

## Installation

```bash
# Cloner le dépôt
git clone https://github.com/mohamed-amine-dev/Bank-App.git

# Installer les dépendances
cd Bank-App
npm install

# Lancer l'application
npx expo start
```

Scannez le QR code avec l'application **Expo Go** sur votre smartphone.

## Auteur

Projet réalisé dans le cadre du TP React Native — Université Abdelmalek Essaâdi, Tanger.
