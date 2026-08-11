# 💖 Our Story — A Romantic Proposal Website

> A beautifully crafted interactive proposal website designed to turn a special question into an unforgettable digital experience. ❤️

<p align="center">
  <strong>🌹 Memories • 💌 Emotions • 🎵 Music • 💍 Proposal • 🎉 Celebration</strong>
</p>
---

## ✨ Overview

**Our Story** is a romantic, interactive web experience created to present a proposal through a carefully designed journey of memories, emotions, music, and celebration.

The website takes the visitor through multiple immersive pages, each representing a different part of the story — from the opening moment to the final celebration.

## 🌐 Live Demo

> Experience the complete proposal journey online. ❤️

<p align="center">
  <a href="https://proposal-website-liard.vercel.app">
    <strong>💖 View Live Website →</strong>
  </a>
</p>

## 📸 Project Screenshots

### 🌸 Welcome

<p align="center">
  <img src="./screenshots/welcome.png" width="390" alt="Welcome Page" />
</p>

---

### 💕 Our Story — Timeline

<p align="center">
  <img src="./screenshots/timeline.png" width="390" alt="Timeline Page" />
</p>

### 💕 Our Story — Wide Timeline

<p align="center">
  <img src="./screenshots/timelineWide.png" width="390" alt="Wide Timeline Page" />
</p>

---

### 🖼️ Our Memories — Gallery

<p align="center">
  <img src="./screenshots/gallery.png" width="390" alt="Gallery Page" />
</p>

---

### 💌 A Letter From My Heart

<p align="center">
  <img src="./screenshots/letter.png" width="390" alt="Letter Page" />
</p>

---

### 💍 The Proposal

<p align="center">
  <img src="./screenshots/proposal.png" width="390" alt="Proposal Page" />
</p>

---

### 🎉 Celebration

<p align="center">
  <img src="./screenshots/celebration.png" width="390" alt="Celebration Page" />
</p>

## 🌹 Experience Flow

```text
🌸 Splash
    ↓
💖 Welcome
    ↓
🕰️ Timeline
    ↓
📸 Gallery
    ↓
💌 Letter
    ↓
💍 Proposal
    ↓
🎉 Celebration
```

## 🎀 Features

- Romantic premium UI
- Animated backgrounds and visual effects
- Aurora / atmospheric background effects
- Background music across the experience
- Interactive memory gallery
- Relationship timeline
- Personal letter section
- Interactive proposal page
- Dedicated celebration page
- Smooth page-to-page navigation
- Responsive design for mobile and desktop
- Reusable React components
- Smooth CSS animations and transitions
- Floating particles and visual effects
- Automatic scroll-to-top navigation

## 🛠️ Tech Stack

### 🎨 Frontend

- React
- TypeScript
- React Router
- HTML5
- CSS3

### ⚙️ Development & Tooling

- Vite
- ESLint
- Prettier
- Git
- GitHub

## 💝 Customize Your Story

The website is designed to make personalization simple.

For normal customization, you mainly need to work with:

- `src/data/`
- `src/assets/images/`
- `src/assets/music/`

> 💡 You normally do not need to modify the React components or pages just to change your personal content.

---

## 1️⃣ Change Names & Personal Information

Personal information is managed inside the project's data files.

Open the relevant file inside:

```text
src/data/
```

## 2️⃣ Add Timeline Memories

Open:

```text
src/data/timeline.ts
```

This file contains the timeline/memory data.

To add a new memory:

1. Open src/data/timeline.ts
2. Copy an existing timeline item.
3. Paste it below the existing item.
4. Replace the existing text and image reference with your own.
5. Save the file.

> 💡 Copying an existing item is the easiest and safest way to add a new memory.

## 3️⃣ Add Gallery Photos

Gallery content is managed through:

```text
src/data/gallery.ts
```

Add your photos to the appropriate image folder and then update the corresponding gallery data.

Recommended image formats:

- .jpg
- .jpeg
- .png
- .webp

> 💡 Use reasonably sized images so the website loads quickly.

## 4️⃣ Add Background Music

Music files are stored in:

src/assets/music/

The current tracks are:

- welcome.mp3
- timeline.mp3
- gallery.mp3
- letter.mp3
- proposal.mp3
- celebration.mp3

### Replace an existing song

The easiest way to change music is to replace an existing file while keeping the same filename.

For example:

```text
welcome.mp3
```

can be replaced with your own welcome music.

> 💡 Keeping the same filename means you usually do not need to change the existing code.

Add a completely new music track

Adding a new track with a new filename may require updating the code that references the music.

For beginners, replacing an existing track is recommended.

> ⚠️ Only use music that you have permission to use or that is appropriately licensed.

## 5️⃣ Customize the Letter

Open:

```text
src/data/Letter.ts
```

Replace the existing letter content with your own message.

You can personalize the existing:

- Greeting
- Letter content
- Personal message
- Signature

> Keep the existing property/variable names unchanged.

## 6️⃣ Customize the Proposal

Open:

```text
src/data/proposal.ts
```

Update the existing proposal-related text with your own message.

You can personalize the existing:

- Proposal message
- Questions
- Button text
- Supporting messages

> 💡 The safest approach is to copy the existing structure and change only the text values.

## 7️⃣ Customize the Celebration

Open:

```text
src/data/celebration.ts
```

Update the existing celebration content with your own final message.

You can personalize the existing:

- Celebration message
- Supporting text
- Final moment content

> 🎉 Keep the existing data structure unchanged and modify only the content.

---

## 📂 Where Everything Is Located

### Personal Content

```text
src/data/
├── timeline.ts
├── gallery.ts
├── Letter.ts
├── proposal.ts
└── celebration.ts
```

### Photos

```text
src/assets/images/
└── timeline/
```

### Quick Reference

| Want to change | Edit                      |
| -------------- | ------------------------- |
| 🕰️ Timeline    | `src/data/timeline.ts`    |
| 📸 Gallery     | `src/data/gallery.ts`     |
| 💌 Letter      | `src/data/Letter.ts`      |
| 💍 Proposal    | `src/data/proposal.ts`    |
| 🎉 Celebration | `src/data/celebration.ts` |
| 📸 Photos      | `src/assets/images/`      |
| 🎵 Music       | `src/assets/music/`       |

---

## 📂 Project Structure

The project follows a modular React + TypeScript structure.

### ⭐ Important folders

```text
src/
├── assets/        → Images, backgrounds and music
├── components/    → Reusable UI components
├── data/          → ✏️ Personal content
├── pages/         → Website pages
├── styles/        → Global styles and animations
└── types/         → TypeScript types
```

<details>
<summary>View Complete Project Structure</summary>

```text
proposal-website
├── screenshots
│   ├── celebration.png
│   ├── gallery.png
│   ├── letter.png
│   ├── proposal.png
│   ├── timeline.png
│   ├── timelineWide.png
│   └── welcome.png
├── src
│   ├── assets
│   │   ├── images
│   │   │   ├── backgrounds
│   │   │   │   ├── Aurora
│   │   │   │   │   ├── Aurora.css
│   │   │   │   │   └── Aurora.tsx
│   │   │   │   └── SoftAurora
│   │   │   │       ├── SoftAurora.css
│   │   │   │       └── SoftAurora.tsx
│   │   │   └── timeline
│   │   │       ├── close.jpg
│   │   │       ├── foravre.jpg
│   │   │       ├── hello.jpg
│   │   │       ├── hello1.jpg
│   │   │       ├── hello2.jpg
│   │   │       └── smile.jpg
│   │   └── music
│   │       ├── celebration.mp3
│   │       ├── gallery.mp3
│   │       ├── letter.mp3
│   │       ├── proposal.mp3
│   │       ├── timeline.mp3
│   │       └── welcome.mp3
│   ├── components
│   │   ├── BackgroundMusic
│   │   │   └── BackgroundMusic.tsx
│   │   ├── Celebration
│   │   │   ├── CelebrationCard
│   │   │   │   ├── CelebrationCard.css
│   │   │   │   └── CelebrationCard.tsx
│   │   │   ├── CelebrationEffect
│   │   │   │   ├── CelebrationEffect.css
│   │   │   │   └── CelebrationEffect.tsx
│   │   │   └── CelebrationMessage
│   │   │       ├── CelebrationMessage.css
│   │   │       └── CelebrationMessage.tsx
│   │   ├── common
│   │   │   └── ScrollToTop.tsx
│   │   ├── effects
│   │   │   ├── CanvasStars
│   │   │   │   ├── CanvasStars.css
│   │   │   │   └── CanvasStars.tsx
│   │   │   ├── stars.css
│   │   │   └── stars.tsx
│   │   ├── Gallery
│   │   │   ├── GalleryHeader
│   │   │   │   ├── GalleryHeader.css
│   │   │   │   └── GalleryHeader.tsx
│   │   │   ├── GalleryThumbnails
│   │   │   │   ├── GalleryThumbnails.css
│   │   │   │   └── GalleryThumbnails.tsx
│   │   │   └── GalleryViewer
│   │   │       ├── GalleryViewer.css
│   │   │       └── GalleryViewer.tsx
│   │   ├── layout
│   │   │   └── MainLayout
│   │   │       ├── index.tsx
│   │   │       └── MainLayout.css
│   │   ├── Letter
│   │   │   ├── LetterContent
│   │   │   │   ├── LetterContent.css
│   │   │   │   └── LetterContent.tsx
│   │   │   ├── LetterHeader
│   │   │   │   ├── LetterHeader.css
│   │   │   │   └── LetterHeader.tsx
│   │   │   ├── LetterPaper
│   │   │   │   ├── LetterPaper.css
│   │   │   │   └── LetterPaper.tsx
│   │   │   └── Signature
│   │   │       ├── Signature.css
│   │   │       └── Signature.tsx
│   │   ├── Proposal
│   │   │   ├── ProposalAction
│   │   │   │   ├── ProposalAction.css
│   │   │   │   └── ProposalAction.tsx
│   │   │   ├── ProposalHeart
│   │   │   │   ├── ProposalHeart.css
│   │   │   │   └── ProposalHeart.tsx
│   │   │   ├── ProposalIcon
│   │   │   │   ├── ProposalIcon.css
│   │   │   │   └── ProposalIcon.tsx
│   │   │   ├── ProposalMessage
│   │   │   │   ├── ProposalMessage.css
│   │   │   │   └── ProposalMessage.tsx
│   │   │   └── ProposalQuestions
│   │   │       ├── ProposalQuestions.css
│   │   │       └── ProposalQuestions.tsx
│   │   ├── TimelineCard
│   │   │   ├── TimelineCard.css
│   │   │   └── TimelineCard.tsx
│   │   ├── TimelineDetails
│   │   │   ├── TimelineContent
│   │   │   │   ├── TimelineContent.css
│   │   │   │   └── TimelineContent.tsx
│   │   │   ├── TimelineHero
│   │   │   │   ├── TimelineHero.css
│   │   │   │   └── TimelineHero.tsx
│   │   │   ├── TimelineDetails.css
│   │   │   └── TimelineDetails.tsx
│   │   └── ui
│   │       ├── GalleryStack
│   │       │   ├── GalleryStack.css
│   │       │   └── GalleryStack.tsx
│   │       ├── NextSection
│   │       │   ├── NextSection.css
│   │       │   └── NextSection.tsx
│   │       └── Quote
│   │           ├── Quote.css
│   │           └── Quote.tsx
│   ├── data
│   │   ├── celebration.ts
│   │   ├── gallery.ts
│   │   ├── Letter.ts
│   │   ├── proposal.ts
│   │   └── timeline.ts
│   ├── pages
│   │   ├── Celebration
│   │   │   ├── Celebration.css
│   │   │   └── Celebration.tsx
│   │   ├── Gallery
│   │   │   ├── Gallery.css
│   │   │   └── Gallery.tsx
│   │   ├── Letter
│   │   │   ├── Letter.css
│   │   │   └── Letter.tsx
│   │   ├── Proposal
│   │   │   ├── Proposal.css
│   │   │   └── Proposal.tsx
│   │   ├── Splash
│   │   │   ├── Splash.css
│   │   │   └── Splash.tsx
│   │   ├── Timeline
│   │   │   ├── Timeline.css
│   │   │   └── Timeline.tsx
│   │   └── Welcome
│   │       ├── Welcome.css
│   │       └── Welcome.tsx
│   ├── styles
│   │   ├── animations.css
│   │   ├── global.css
│   │   └── variables.css
│   ├── types
│   │   ├── gallery.ts
│   │   ├── Letter.ts
│   │   ├── proposal.ts
│   │   └── timeline.ts
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

</details>
## 🎵 Music

> The experience includes custom background music to make different moments of the story feel more immersive.

Music files are organized inside:
`src/assets/music/`.

Available tracks include:

- `welcome.mp3`
- `timeline.mp3`
- `gallery.mp3`
- `letter.mp3`
- `proposal.mp3`
- `celebration.mp3`

## 🎨 Design

The website follows a romantic dark-theme aesthetic built around:

- Soft pink gradients
- Deep midnight backgrounds
- Glassmorphism
- Ambient glows
- Aurora effects
- Elegant typography
- Subtle animations
- Floating particles
- Heart and sparkle effects

> The goal is to keep the interface premium and emotional without making it visually overwhelming.

## Responsive Design

The website is designed to work across:

- 💻 Desktop
- 📱 Mobile
- 📲 Tablet

> Layouts, typography, spacing and interactive elements adapt to different screen sizes.

## Prerequisites

Before getting started, make sure you have:

- [Node.js](https://nodejs.org/) installed
- Git installed
- A code editor such as VS Code
- Your photos ready
- Your music files ready
- Your personal messages ready

## Getting Started

1. Clone the repository

```bash
   git clone https://github.com/manas-jha19/proposal-website.git
```

2. Navigate into the project

```bash
   cd proposal-website
```

3. Install dependencies

```bash
   npm install
```

4. Start the development server

```bash
   npm run dev
```

> The application will be available on the local development server.

## Build for Production

```bash
npm run build
```

### To preview the production build:

```bash
npm run preview
```

## 🌐 Deployment

The project is ready to be deployed as a Vite + React frontend application.

### 1️⃣ Create a production build

```bash
npm run build
```

This generates the production files inside:

```text
dist/
```

### 2️⃣ Deploy

You can deploy the project using platforms such as:

- Vercel
- Netlify
- Render

> 💡 For a Vite frontend application, Vercel or Netlify are simple options for beginners.

## 💡 Why I Built This

> This project isn't just another frontend application.

> It was created as a personal digital experience where design, animation, music and storytelling come together to make a simple proposal feel like a complete journey.

> Every section was designed to feel like another chapter of the story. ❤️

## ❤️ Final Moment

The journey ends with a dedicated celebration page:

You Said YES! ❤️

A small digital moment designed to feel memorable, emotional and special.

## 🛠️ Troubleshooting

### ❌ The website does not start

Try:

```bash
npm install
npm run dev
```

If the problem continues, check the terminal for the exact error message.

### ❌ An image is not showing

Check:

- The image exists in the correct folder.
- The filename is correct.
- The file extension is correct.
- The image reference matches the filename.

### ❌ Music is not playing

Check:

- The audio file exists inside `src/assets/music/`.
- The filename is correct.
- The file extension is correct.
- The music reference points to the correct file.

> ⚠️ Modern browsers may restrict automatic audio playback until the user interacts with the page.

---

## 👨‍💻 Author

**Manas Jha**

B.Tech — Computer Science

### Connect with me

- GitHub: [manas-jha](https://github.com/manas-jha19)
- LinkedIn: [Manas Jha](https://www.linkedin.com/in/manas-jha1111)
