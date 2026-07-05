# LifeReplay

Application mobile de timeline intelligente et analyse comportementale par IA.

## Quick Start

```bash
# Backend
cd backend
cp .env.example .env
docker-compose up -d
uvicorn app.main:app --reload

# Mobile
cd mobile
npm install
npx expo start
```

## Structure

```
lifereplay/
├── mobile/          # React Native + Expo
│   ├── src/
│   │   ├── screens/     # Écrans de l'app
│   │   ├── components/  # Composants réutilisables
│   │   ├── stores/      # Zustand stores
│   │   ├── collectors/  # Data providers (iOS/Android)
│   │   ├── services/    # API client, sync engine
│   │   ├── theme/       # Design tokens
│   │   └── ml/          # On-device ML
│   └── App.tsx
│
├── backend/         # Python FastAPI
│   ├── app/
│   │   ├── api/         # Routes API REST
│   │   ├── models/      # SQLAlchemy + TimescaleDB
│   │   ├── services/    # Scoring, insights, simulation
│   │   └── workers/     # Celery background tasks
│   ├── migrations/      # Alembic
│   └── seeds/           # Données synthétiques
│
├── ml/              # Training pipeline
│   └── training/        # XGBoost, Random Forest, export
│
├── docker-compose.yml
└── .env.example
```

## Documentation produit complète

Voir `LIFEREPLAY_DOCUMENT.md` à la racine du dossier `APP MOBILE`.
