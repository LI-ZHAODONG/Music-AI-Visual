# Music AI Visual

An AI-powered platform for music artists to generate short videos from images using the Pika API. Upload your photos, write a prompt, and let AI bring your music visuals to life.

---

## Features

- Upload images and generate short AI videos
- Text prompt support to guide video style and motion
- Slideshow / montage generation from multiple images
- Clean dashboard for managing your generated videos
- Built for music artists — fast, simple, creative

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Video | Pika API |
| Database | PostgreSQL + Prisma *(coming soon)* |
| Auth | Clerk *(coming soon)* |
| Storage | Cloudinary / AWS S3 *(coming soon)* |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Pika API key — sign up at [pika.art](https://pika.art)

### Installation

```bash
# Clone the repo
git clone https://github.com/LI-ZHAODONG/Music-AI-Visual.git
cd Music-AI-Visual

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your PIKA_API_KEY to .env.local

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login & signup pages
│   ├── dashboard/       # Creator dashboard
│   ├── generate/        # Video generation flow
│   ├── gallery/         # Generated videos gallery
│   └── api/             # Backend API routes
│       ├── upload/      # File upload handler
│       ├── generate/    # Pika API integration
│       └── jobs/        # Job status polling
├── components/          # Reusable UI components
└── lib/
    ├── pika.ts          # Pika API client
    └── storage.ts       # File storage helpers
```

---

## Roadmap

- [x] Project scaffolding
- [ ] File upload UI
- [ ] Pika API integration (image-to-video)
- [ ] Job queue & status tracking
- [ ] User authentication
- [ ] Video gallery
- [ ] Download & share

---

## License

Private — All rights reserved.
