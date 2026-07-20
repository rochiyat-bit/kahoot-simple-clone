# 🎮 Interactive Real-Time Quiz Application (Kahoot Clone)

A feature-rich, production-ready quiz application built with Next.js 14+, PostgreSQL, Socket.io, and Framer Motion. Create interactive quizzes and play them in real-time with friends, featuring live scoring, animations, and engaging gameplay.

## ✨ Key Features

### 🎓 Host Features
- User authentication with NextAuth.js
- Create, edit, and manage quizzes
- Multiple choice and true/false questions
- Configurable timers (10s-120s) and point values
- Generate 6-digit game PINs
- Real-time participant monitoring
- Live leaderboard tracking

### 👥 Participant Features
- Join games instantly without login
- Choose from 20 unique avatars
- Real-time gameplay with instant feedback
- Live score and rank tracking
- Mobile-responsive interface

### ⚡ Real-Time Features
- Socket.io for synchronized gameplay
- Live participant updates
- Synchronized timers across all devices
- Instant score calculations

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router, TypeScript)
- **Database**: PostgreSQL + Sequelize ORM
- **Real-Time**: Socket.io
- **Auth**: NextAuth.js
- **State**: Zustand
- **Validation**: Zod
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 13+
- npm or yarn

### Installation

1. **Clone and install dependencies**
\`\`\`bash
git clone <repository-url>
cd kahoot-simple-clone
npm install
\`\`\`

2. **Set up PostgreSQL database**
\`\`\`bash
psql -U postgres
CREATE DATABASE kahoot_clone;
\q
\`\`\`

3. **Configure environment**
\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit \`.env.local\`:
\`\`\`env
DATABASE_URL=postgresql://postgres:password@localhost:5432/kahoot_clone
NEXTAUTH_SECRET=$(openssl rand -base64 32)
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SOCKET_URL=http://localhost:3000
\`\`\`

4. **Run development server**
\`\`\`bash
npm run dev
\`\`\`

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
kahoot-simple-clone/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (auth, quiz, game)
│   ├── (auth)/            # Auth pages
│   ├── (dashboard)/       # Dashboard pages
│   └── game/              # Game pages
├── lib/                   # Core libraries
│   ├── db/               # Database & models
│   ├── socket/           # Socket.io server
│   ├── utils/            # Utilities (scoring, gamePin)
│   └── validations/      # Zod schemas
├── components/           # React components
├── hooks/               # Custom hooks
├── store/               # Zustand stores
└── types/               # TypeScript types
\`\`\`

## 🎯 Usage

### For Hosts
1. Register/Login at `/login`
2. Create quiz from dashboard
3. Start game and share PIN
4. Monitor participants in real-time
5. Control game flow and view results

### For Participants
1. Click "Join Game" on home page
2. Enter 6-digit PIN
3. Choose nickname and avatar
4. Play and compete!

## 🎨 Scoring System

\`\`\`
Points = Base Points (1000) × Time Factor (0.5-1.0)
- Fastest answer: 1000 points
- Slowest answer: 500 points
- Wrong answer: 0 points
\`\`\`

## 📡 API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register user
- \`POST /api/auth/[...nextauth]\` - Auth endpoints

### Quiz Management
- \`GET /api/quiz\` - List quizzes
- \`POST /api/quiz\` - Create quiz
- \`PUT /api/quiz/[id]\` - Update quiz
- \`DELETE /api/quiz/[id]\` - Delete quiz

### Game Management
- \`POST /api/game/create\` - Create game session
- \`POST /api/game/join\` - Join game
- \`POST /api/game/[pin]/start\` - Start game
- \`POST /api/game/[pin]/answer\` - Submit answer

### Socket.io Events
- \`join-game\`, \`participant-joined\`
- \`game-started\`, \`question-started\`
- \`answer-result\`, \`leaderboard-update\`
- \`next-question\`, \`game-ended\`

## 🚢 Deployment

### Vercel
\`\`\`bash
npm i -g vercel
vercel
# Set env variables in Vercel dashboard
\`\`\`

### Docker
\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## 🔐 Security

- Password hashing with bcryptjs
- SQL injection prevention via Sequelize
- XSS protection with input validation
- CSRF protection via NextAuth.js
- Environment variable protection

## 🐛 Troubleshooting

**Database Connection:**
\`\`\`bash
pg_isready
psql "postgresql://user:password@localhost:5432/kahoot_clone"
\`\`\`

**Build Issues:**
\`\`\`bash
rm -rf .next node_modules package-lock.json
npm install
\`\`\`

## 📝 License

MIT License - see LICENSE file

## 🙏 Acknowledgments

- Inspired by Kahoot!
- Built with Next.js, PostgreSQL, Socket.io & Framer Motion

---

**Built with ❤️ for interactive learning**
