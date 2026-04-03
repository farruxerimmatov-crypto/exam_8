# 🎓 EduBot — Ta'lim markazi boshqaruv tizimi

## Texnologiyalar
- **Backend**: NestJS + Prisma + PostgreSQL
- **Frontend**: Next.js 14 + TypeScript + Tailwind
- **Bot**: Telegraf (Telegram Bot API)
- **Cache/Queue**: Redis + Bull
- **Face Recognition**: Python FastAPI (alohida servis)
- **SMS**: Eskiz.uz API

## Tezkor ishga tushirish

### 1. Talab qilinadigan dasturlar
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- Python 3.10+ (face recognition uchun)

### 2. Backend sozlash
```bash
cd backend
cp .env.example .env
# .env ni to'ldiring

npm install
npx prisma migrate dev --name init
npx prisma generate
npm run prisma:seed
npm run start:dev
```

### 3. Frontend sozlash
```bash
cd frontend
cp .env.local.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1

npm install
npm run dev
```

### 4. Docker orqali (tavsiya etiladi)
```bash
# Root papkada
docker-compose up -d
```

## API Hujjatlari
Swagger: http://localhost:3000/api/docs

## Demo kirish
- Admin: `+998901000001` / `admin123456`
- O'qituvchi: `+998901000002` / `admin123456`
- Ota-ona: `+998901000003` / `admin123456`

## Arxitektura
```
edubot/
├── backend/          # NestJS API
│   ├── src/
│   │   ├── auth/         # JWT auth, RBAC
│   │   ├── students/     # O'quvchilar
│   │   ├── groups/       # Guruhlar, darslar
│   │   ├── attendance/   # Davomat (Face ID)
│   │   ├── sms/          # SMS xabarnoma
│   │   ├── payment/      # To'lovlar
│   │   ├── homework/     # Vazifalar
│   │   ├── rating/       # Reyting tizimi
│   │   ├── telegram/     # Telegram bot
│   │   └── face-recognition/ # Face ID integratsiya
│   └── prisma/       # DB schema + seed
├── frontend/         # Next.js Admin Panel
│   └── src/app/
│       ├── login/
│       └── dashboard/
│           ├── students/
│           ├── attendance/
│           ├── payment/
│           ├── homework/
│           └── rating/
├── docker-compose.yml
└── README.md
```

## API Endpointlar
| Method | URL | Tavsif |
|--------|-----|--------|
| POST | /api/v1/auth/register | Ro'yxatdan o'tish |
| POST | /api/v1/auth/login | Kirish |
| GET | /api/v1/auth/me | Profil |
| GET | /api/v1/students | O'quvchilar ro'yxati |
| POST | /api/v1/students | Yangi o'quvchi |
| GET | /api/v1/students/:id/profile | Profil + statistika |
| PUT | /api/v1/students/:id/face-vector | Face vektori |
| GET | /api/v1/groups | Guruhlar |
| POST | /api/v1/groups/:id/lessons | Dars qo'shish |
| POST | /api/v1/attendance/face-id | Face ID davomat |
| POST | /api/v1/attendance/manual | Qo'lda davomat |
| GET | /api/v1/attendance/heatmap/:id | Faollik heatmap |
| POST | /api/v1/payment | To'lov qo'shish |
| GET | /api/v1/payment/monthly/:groupId | Oylik to'lov holati |
| POST | /api/v1/homework | Vazifa berish |
| PUT | /api/v1/homework/:id/student/:sid | Vazifa holati |
| GET | /api/v1/rating/group/:groupId | Guruh reytingi |
| POST | /api/v1/face/register | Yuzni ro'yxatga olish |
| POST | /api/v1/face/identify | Yuzdan aniqlash |
| POST | /api/v1/sms/send | SMS yuborish |
