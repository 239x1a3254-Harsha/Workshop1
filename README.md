# 🎓 EduVerse AI - Complete Educational Ecosystem

[![Docker](https://img.shields.io/badge/Docker-Ready-blue)](https://docker.com)
[![React](https://img.shields.io/badge/React-18-61DAFB)](https://reactjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688)](https://fastapi.tiangolo.com)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB)](https://python.org)

EduVerse AI is a comprehensive educational platform featuring three integrated portals (Student, Teacher, Admin) with AI-powered features, virtual labs, resume builder, gamification, and real-time collaboration tools.

![EduVerse AI Dashboard](docs/images/dashboard.png)

---

## 📋 Table of Contents

- [Features](#-features)
- [Quick Start (Docker)](#-quick-start-docker)
- [Default Credentials](#-default-credentials)
- [Environment Variables](#-environment-variables)
- [Architecture](#-architecture)
- [API Documentation](#-api-documentation)
- [Development Setup](#-development-setup)
- [Testing](#-testing)
- [Troubleshooting](#-troubleshooting)
- [References](#-references)

---

## ✨ Features

### 🎓 Student Portal
- **AI Study Assistant** - SmolLM2-powered tutoring with voice/text interaction
- **Career Roadmap** - Interactive mind maps with AI-generated career paths
- **Resume Builder** - AI-powered resume generation with multiple templates
- **Virtual Labs** - Interactive simulations:
  - 🔬 Chemistry Titration Lab
  - 🚀 Physics Projectile Motion
  - ⚡ Digital Logic Gates
  - 🧠 Neural Network Simulation
- **Quiz Engine** - Adaptive assessments with instant feedback
- **Study Groups** - AI-powered group recommendations
- **Gamification** - XP, badges, streaks, and leaderboards
- **Calendar** - Assignment deadlines and event scheduling

### 👨‍🏫 Teacher Portal
- **Student Management** - Suspend, transfer, delete students
- **Daily Performance Tracking** - Monitor student progress
- **Quiz Creation** - Build custom assessments
- **Analytics Dashboard** - Class performance insights
- **Content Management** - Upload and organize materials

### 🛠️ Admin Portal
- **User Management** - Manage all users across the platform
- **System Analytics** - Export comprehensive reports
- **AI Model Configuration** - Manage AI service settings
- **Platform Settings** - Global configuration options

### 🌓 UI Features
- **Dark Mode** - Full dark theme support
- **Responsive Design** - Works on all devices
- **Real-time Updates** - WebSocket-powered notifications

---

## 🚀 Quick Start (Docker)

### Prerequisites
- Docker Engine 20.10+
- Docker Compose 2.0+
- 8GB+ RAM recommended
- 10GB free disk space

### Step-by-Step Instructions

#### 1. Clone the Repository
```bash
git clone https://github.com/your-org/eduverse-ai.git
cd eduverse-ai
```

#### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your settings (optional - defaults work for local dev)
nano .env
```

#### 3. Build and Start Services
```bash
# Build all services
docker-compose build

# Start all services
docker-compose up -d

# Or build and start in one command
docker-compose up -d --build
```

#### 4. Verify Installation
```bash
# Check all services are running
docker-compose ps

# View logs
docker-compose logs -f

# Check backend health
curl http://localhost:8000/health
```

#### 5. Access the Application
- **Frontend**: http://localhost:80
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Adminer (DB)**: http://localhost:8080

#### 6. Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (⚠️ deletes data)
docker-compose down -v
```

---

## 🔑 Default Credentials

| Role | Username | Password | Portal |
|------|----------|----------|--------|
| Student | student@eduverse.ai | Student@123 | /student |
| Teacher | teacher@eduverse.ai | Teacher@123 | /teacher |
| Admin | admin@eduverse.ai | Admin@123 | /admin |

**Demo Student Accounts:**
| Name | Email | Password |
|------|-------|----------|
| Rahul Sharma | rahul.s@eduverse.ai | Demo@123 |
| Priya Patel | priya.p@eduverse.ai | Demo@123 |
| Amit Kumar | amit.k@eduverse.ai | Demo@123 |

---

## 🔧 Environment Variables

### Required Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://eduverse:eduverse@postgres:5432/eduverse` |
| `REDIS_URL` | Redis connection string | `redis://redis:6379/0` |
| `SECRET_KEY` | JWT secret key | `your-super-secret-key-change-in-production` |
| `OPENAI_API_KEY` | OpenAI API key (optional) | - |

### AI Model Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `SMOLLM2_MODEL` | SmolLM2 model identifier | `HuggingFaceTB/SmolLM2-135M-Instruct` |
| `WHISPER_MODEL` | Whisper model size | `base` |
| `SPEECHT5_MODEL` | SpeechT5 model | `microsoft/speecht5_tts` |
| `ENABLE_AI_MODELS` | Enable AI model loading | `true` |

### Feature Flags

| Variable | Description | Default |
|----------|-------------|---------|
| `ENABLE_RESUME_BUILDER` | Enable resume builder | `true` |
| `ENABLE_VIRTUAL_LABS` | Enable virtual labs | `true` |
| `ENABLE_GAMIFICATION` | Enable gamification | `true` |
| `ENABLE_STUDY_GROUPS` | Enable study groups | `true` |
| `ENABLE_DARK_MODE` | Enable dark mode | `true` |

### Email Configuration (Optional)

| Variable | Description | Default |
|----------|-------------|---------|
| `SMTP_HOST` | SMTP server host | - |
| `SMTP_PORT` | SMTP server port | `587` |
| `SMTP_USER` | SMTP username | - |
| `SMTP_PASSWORD` | SMTP password | - |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Nginx (Port 80)                          │
│                    Reverse Proxy + Static                         │
└────────────────────┬────────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
┌───────▼────────┐      ┌─────────▼────────┐
│   Frontend     │      │     Backend      │
│  React + Vite  │      │   FastAPI        │
│   (Port 3000)  │      │   (Port 8000)    │
└────────────────┘      └─────────┬────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
            ┌───────▼────────┐      ┌───────────▼────────┐
            │   PostgreSQL   │      │      Redis         │
            │   (Port 5432)  │      │    (Port 6379)     │
            └────────────────┘      └────────────────────┘
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend | FastAPI, Python 3.11, SQLAlchemy, Pydantic |
| Database | PostgreSQL 15 |
| Cache | Redis 7 |
| AI/ML | Transformers, PyTorch, SmolLM2, Whisper, SpeechT5 |
| DevOps | Docker, Docker Compose, Nginx |

---

## 📚 API Documentation

### Interactive API Docs
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Key Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/auth/login` | POST | User authentication |
| `/api/v1/auth/register` | POST | User registration |
| `/api/v1/ai/chat` | POST | AI chat completion |
| `/api/v1/ai/speech-to-text` | POST | Speech recognition |
| `/api/v1/ai/text-to-speech` | POST | Voice synthesis |
| `/api/v1/resume/generate` | POST | Generate resume PDF |
| `/api/v1/resume/templates` | GET | List resume templates |
| `/api/v1/virtual-labs/simulations` | GET | List available simulations |
| `/api/v1/virtual-labs/simulations/{id}/run` | POST | Run simulation |
| `/api/v1/students/{id}/suspend` | POST | Suspend student |
| `/api/v1/students/{id}/performance` | GET | Daily performance |
| `/api/v1/gamification/leaderboard` | GET | Get leaderboard |
| `/api/v1/study-groups/recommendations` | GET | Group recommendations |
| `/api/v1/admin/analytics/export` | GET | Export analytics |

---

## 💻 Development Setup

### Without Docker

#### Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
alembic upgrade head

# Start development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### With Docker (Recommended)
```bash
# Start in development mode with hot reload
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

---

## 🧪 Testing

### Run All Tests
```bash
# Backend tests
docker-compose exec backend pytest

# With coverage
docker-compose exec backend pytest --cov=app --cov-report=html
```

### Run Specific Tests
```bash
# API tests
docker-compose exec backend pytest tests/test_api/

# Service tests
docker-compose exec backend pytest tests/test_services/

# Integration tests
docker-compose exec backend pytest tests/test_integration/
```

### Frontend Tests
```bash
# Unit tests
cd frontend && npm test

# E2E tests
cd frontend && npm run test:e2e
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. AI Models Not Loading
```bash
# Check model download status
docker-compose logs backend | grep -i "model"

# Clear model cache
docker-compose exec backend rm -rf /app/models/*

# Restart backend
docker-compose restart backend
```

#### 2. Database Connection Failed
```bash
# Check PostgreSQL status
docker-compose ps postgres

# View PostgreSQL logs
docker-compose logs postgres

# Reset database (⚠️ deletes all data)
docker-compose down -v
docker-compose up -d postgres
```

#### 3. Frontend Not Loading
```bash
# Check Nginx status
docker-compose ps nginx

# View Nginx logs
docker-compose logs nginx

# Rebuild frontend
docker-compose build --no-cache frontend
docker-compose up -d frontend
```

#### 4. Redis Connection Issues
```bash
# Check Redis status
docker-compose exec redis redis-cli ping

# Should return: PONG
```

#### 5. Port Already in Use
```bash
# Find process using port 80
sudo lsof -i :80

# Kill process or change port in docker-compose.yml
```

### Performance Optimization

#### Slow AI Responses
- Enable model caching: Set `ENABLE_MODEL_CACHE=true`
- Use smaller models: Set `SMOLLM2_MODEL=HuggingFaceTB/SmolLM2-135M-Instruct`
- Increase worker processes: Set `WORKERS=4` in docker-compose.yml

#### High Memory Usage
- Disable unused AI models in `.env`
- Reduce PostgreSQL shared_buffers
- Use Redis memory policies

---

## 📄 Resume Builder

### Features
- **AI-Powered Summary Generation** - Based on student profile and career goals
- **Template Recommendations** - AI-suggested templates based on academic background
- **Skill Suggestions** - AI-recommended skills from performance data
- **Multiple Export Formats** - PDF, DOCX, HTML

### Templates
| Template | Best For | Features |
|----------|----------|----------|
| Modern | B.Tech, CSE | Clean, professional design |
| Academic | 10th, 12th Standard | Education-focused layout |
| Technical | Engineering | Skills-highlighting format |
| Creative | Design, Arts | Visual portfolio style |

---

## 🔬 Virtual Labs

### Available Simulations

#### 1. Chemistry Titration Lab
- pH curve visualization
- Equivalence point detection
- Multiple acid-base combinations
- Real-time graph plotting

#### 2. Physics Projectile Motion
- Trajectory calculation
- Velocity vector display
- Range and height analysis
- Air resistance toggle

#### 3. Digital Logic Gates
- AND, OR, NOT, NAND, NOR, XOR gates
- Truth table generation
- Circuit builder
- Real-time output display

#### 4. Neural Network Simulation
- Action potential visualization
- Synaptic transmission
- Membrane potential graphs
- Ion channel dynamics

---

## 🎮 Gamification System

### XP System
| Action | XP Reward |
|--------|-----------|
| Complete Quiz | 50 XP |
| Daily Login | 10 XP |
| Streak (7 days) | 100 XP bonus |
| Help Peer | 25 XP |
| Lab Completion | 75 XP |

### Badges
- 🏆 Quiz Master - Complete 10 quizzes with 90%+ score
- 🔬 Lab Expert - Complete all virtual labs
- 📚 Bookworm - Read 50 learning materials
- 🔥 Streak Champion - 30-day login streak
- 🌟 Helper - Help 20 peers

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 📚 References

### Research Papers
1. [SmolLM2: SmolLM2-135M-Instruct - Hugging Face](https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct)
2. [Whisper: Robust Speech Recognition via Large-Scale Weak Supervision](https://arxiv.org/abs/2212.04356)
3. [SpeechT5: Unified-Modal Encoder-Decoder Pre-training for Spoken Language Processing](https://arxiv.org/abs/2110.07205)

### Technologies
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [Docker Documentation](https://docs.docker.com/)

### Educational Resources
- [Bloom's Taxonomy](https://cft.vanderbilt.edu/guides-sub-pages/blooms-taxonomy/)
- [Gamification in Education](https://www.sciencedirect.com/science/article/pii/S1742287613000239)
- [Adaptive Learning Systems](https://www.researchgate.net/publication/220622653_Adaptive_Learning_Systems)

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-org/eduverse-ai/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/eduverse-ai/discussions)
- **Email**: support@eduverse.ai

---

<p align="center">
  Made with ❤️ for Education
</p>
