# 🇨🇳 Mandarin Trainer

Modern web application for learning Chinese pronunciation with French phonetic assistance.

## 🏗️ Architecture

### Modern Tech Stack
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Backend**: Python FastAPI + SQLAlchemy + Redis
- **Database**: PostgreSQL (production) / SQLite (development)
- **Deployment**: Docker + Docker Compose

### Design Principles
- **Clean Architecture**: Domain, Application, Infrastructure layers
- **SOLID Principles**: Single responsibility, Open/closed, etc.
- **Domain-Driven Design**: Rich domain models and ubiquitous language
- **Dependency Injection**: Testable and maintainable code
- **Event-Driven**: Reactive UI with state management

## 🚀 Quick Start

### Development
```bash
# Install dependencies
npm run setup

# Start development servers
docker-compose up -d

# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Local Development (without Docker)
```bash
# Frontend
cd apps/web
npm install
npm run dev

# Backend (when implemented)
cd services/speech-api
pip install -r requirements.txt
uvicorn main:app --reload
```

## 📁 Project Structure

```
mandarin-trainer/
├── apps/
│   └── web/                    # Next.js 14 TypeScript app
│       ├── app/                # Next.js app router
│       ├── components/         # React components
│       ├── lib/                # Utilities and domain logic
│       ├── package.json
│       └── tsconfig.json
├── services/                   # Backend microservices
│   ├── speech-api/            # Speech recognition & synthesis
│   └── srs-api/               # Spaced repetition system
├── packages/                   # Shared packages
│   └── content/               # Vocabulary & phonetics data
│       ├── vocabulary.json    # 3000+ HSK words
│       └── pinyin_fr_rules.json # French phonetic rules
├── content/                   # MDX articles and guides
├── scripts/                   # Build and deployment scripts
├── turbo.json                 # Turbo monorepo config
├── docker-compose.yml
└── README.md
```

## 🎯 Features

### Core Learning System
- **4 Display Modes**: N1 (Pinyin + French), N2 (Pinyin), N3 (Characters + Pinyin), N4 (Characters)
- **French Phonetics**: `nǐ [ni]`, `xiè [chié]`, `zhōng [joung]`
- **Tone Recognition**: Visual and audio training for 4 Chinese tones
- **Smart Sequencing**: Adaptive word selection based on learning progress

### Technical Features
- **3000+ HSK Words**: Complete vocabulary database
- **Real-time Audio**: Web Audio API with tone synthesis
- **Responsive Design**: Mobile-first responsive interface
- **Offline Support**: PWA with caching strategies
- **Analytics**: Learning progress tracking

## 🔧 Development

### Code Quality
```bash
# Monorepo commands
npm run lint          # Lint all packages
npm run type-check    # TypeScript checking
npm run test          # Run all tests
npm run format        # Format all code

# Per-package commands
cd apps/web
npm run lint
npm run type-check
npm run test
```

### API Documentation
- **OpenAPI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Database Migrations
```bash
cd backend
alembic revision --autogenerate -m "description"
alembic upgrade head
```

## 🎨 Design System

### Component Architecture
- **Atomic Design**: Atoms, molecules, organisms
- **Compound Components**: Self-contained component APIs
- **Render Props**: Flexible component composition
- **Custom Hooks**: Reusable stateful logic

### State Management
- **Zustand**: Lightweight state management
- **React Query**: Server state synchronization
- **Local State**: React hooks for component state

## 📚 Learning Path

### For Developers
1. **Domain Layer**: Study `app/domain/entities/`
2. **Use Cases**: Review `app/application/services/`
3. **API Design**: Explore `app/api/v1/`
4. **Frontend Architecture**: Check `frontend/src/lib/`

### For Contributors
1. Read [CONTRIBUTING.md](./docs/CONTRIBUTING.md)
2. Check [API.md](./docs/API.md) for endpoints
3. Review [ARCHITECTURE.md](./docs/ARCHITECTURE.md)

## 🧪 Testing

### Test Structure
```bash
frontend/
├── __tests__/
│   ├── components/
│   ├── hooks/
│   └── utils/
backend/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
```

### Run Tests
```bash
# Frontend tests
npm test
npm run test:e2e

# Backend tests
pytest
pytest --cov=app tests/
```

## 🚢 Deployment

### Production Build
```bash
# Build all services
docker-compose -f docker-compose.prod.yml build

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables
```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_URL=https://api.mandarin-trainer.com
NEXT_PUBLIC_ENVIRONMENT=production

# Backend (.env)
DATABASE_URL=postgresql://user:pass@localhost:5432/mandarin_trainer
REDIS_URL=redis://localhost:6379
SECRET_KEY=your-secret-key
```

## 📈 Monitoring

### Metrics
- **Frontend**: Core Web Vitals, User interactions
- **Backend**: Request latency, Error rates, Database performance
- **Business**: Learning progress, User engagement

### Logging
- **Structured Logging**: JSON format with correlation IDs
- **Error Tracking**: Sentry integration
- **Performance**: APM monitoring

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Follow code style and write tests
4. Commit changes (`git commit -m 'Add amazing feature'`)
5. Push to branch (`git push origin feature/amazing-feature`)
6. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

---

**🇨🇳 Happy Chinese Learning!**