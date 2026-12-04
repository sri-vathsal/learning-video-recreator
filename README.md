# 🎬 Learning Video Recreator

### Transform Learning Content into Engaging Educational Videos.

Learning Video Recreator is an AI-powered educational video generation platform that transforms learning content into narrated videos with visuals, synchronized captions and structured scenes.

The project combines AI, text-to-speech, automated visual generation and video rendering to simplify educational content creation.

---

## ✨ Features

### 🧠 AI-Powered Script Generation
- Generate educational scripts using AI.
- Organize content into structured sections.
- Support for NVIDIA NIM.
- Ollama fallback for local AI generation.

### 📖 Automated Storyboard Creation
- Convert scripts into individual scenes.
- Generate scene descriptions.
- Organize educational content into visual sequences.

### 🎨 Visual Generation
- Generate educational scene visuals.
- Multiple visual styles.
- Technical illustrations and educational backgrounds.
- Teacher avatar integration.

### 🎙️ Text-to-Speech
- Automated voice narration.
- Edge TTS integration.
- Windows SAPI fallback.
- Word-level audio timestamps.

### 📝 Synchronized Captions
- Audio-synchronized captions.
- Word-level highlighting.
- Timed text presentation.

### 🎞️ Video Rendering
- Automated video generation using FFmpeg.
- Scene-by-scene rendering.
- H.264 video encoding.
- AAC audio encoding.
- 720p video output.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend |
| Vite | Frontend development |
| Node.js | Backend |
| NVIDIA NIM | AI script generation |
| Ollama | Local AI fallback |
| Edge TTS | Voice generation |
| Windows SAPI | Offline voice fallback |
| FFmpeg | Video rendering |

---

## ⚙️ How It Works

```text
Learning Content
       |
       ▼
  AI Script Generation
       |
       ▼
 Storyboard Creation
       |
       ▼
  Scene Visual Generation
       |
       ▼
   Voice Generation
       |
       ▼
  Caption Synchronization
       |
       ▼
   FFmpeg Rendering
       |
       ▼
  Educational Video
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- FFmpeg
- Python (if required by the voice-generation setup)
- Ollama or a configured NVIDIA API connection

### Installation

Clone the repository:

```bash
git clone https://github.com/sri-vathsal/Learning-Video-Recreator.git
```

Navigate into the project:

```bash
cd Learning-Video-Recreator
```

Install dependencies in the frontend and backend directories using their respective package.json files.

Configure the required environment variables and AI provider credentials.

Start the backend and frontend using their respective development scripts.

---

## 🧪 Development & Testing

The project has undergone end-to-end video-generation testing.

A previous validation successfully generated a video with:

- 67 scenes.
- Approximately 13 minutes of video.
- 1280 × 720 resolution.
- H.264 video and AAC audio.
- 1,304 word timestamps.
- Multiple visual styles.
- Automated voice narration.

---

## 🎯 Project Goals

- Make educational video creation easier.
- Automate repetitive video-production tasks.
- Combine AI-generated content with visual storytelling.
- Improve learning experiences through narrated videos.
- Explore practical applications of AI in education.

---

## 👨‍💻 Developer

**Sri Vathsal**

GitHub: https://github.com/sri-vathsal

---

<div align="center">

### 🎓 Learning Video Recreator

**Learn Better. Visualize More. Create Smarter.**

⭐ If you find this project interesting, consider giving it a star!

</div>
