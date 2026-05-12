# YouTube Comments Analytics Dashboard

A real-time analytics dashboard for YouTube video comments with sentiment analysis, category distribution, and interactive filtering capabilities.

![Dashboard Preview](https://img.shields.io/badge/Next.js-15.1.5-black?style=flat&logo=next.js)
![React](https://img.shields.io/badge/React-19.0.0-blue?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css)

## 📋 Features

- **Real-time Dashboard**: Interactive analytics dashboard with live data updates
- **Sentiment Analysis**: Automatic sentiment classification (Positive, Neutral, Negative)
- **Category Distribution**: Visual pie chart showing comment categories
- **Advanced Filtering**: Filter by category, sentiment, and search text
- **Statistics Cards**: Quick overview of total comments, positive sentiment, unique authors, and blocked comments
- **Interactive Charts**: Responsive charts built with Recharts
- **Google Sheets Integration**: Fetch data directly from Google Sheets
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (React 19)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)

## 📦 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ThanuSree59/User_Assistant_Dashboard.git
cd User_Assistant_Dashboard
```

### 2. Install Dependencies

```bash
npm install
```

Or if you use yarn:

```bash
yarn install
```

### 3. Configure Google Sheets (Optional)

If you want to connect to your own Google Sheets data:

1. **Get Google Sheets API Key**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google Sheets API
   - Create credentials (API Key)

2. **Update Configuration** in `app/page.tsx`:
   ```typescript
   const SHEET_ID = "YOUR_SHEET_ID_HERE"  // Replace with your Sheet ID
   const API_KEY = "Your Key Here"        // Replace with your API Key
   const SHEET_NAME = "Sheet1"            // Replace with your sheet name
   ```

3. **Google Sheets Format**:
   Your sheet should have the following columns:
   ```
   | ID | Video ID | Author | Comment Text | Category | Confidence |
   ```

### 4. Run Development Server

```bash
npm run dev
```

Or with yarn:

```bash
yarn dev
```

The application will be available at:
- **Local**: [http://localhost:3000](http://localhost:3000)
- **Network**: Check your terminal for the network URL

## 📖 Usage

### Viewing the Dashboard

1. Open your browser and navigate to `http://localhost:3000`
2. The dashboard will load with sample data or data from your Google Sheets

### Features Overview

#### Statistics Cards
- **Total Comments**: Shows the total number of comments
- **Positive**: Number of positive sentiment comments
- **Unique Authors**: Count of unique comment authors
- **Blocked**: Number of blocked/flagged comments

#### Charts
- **Comments by Category**: Pie chart showing distribution across categories
- **Sentiment Analysis**: Bar chart showing sentiment breakdown

#### Filters
- **Category Filter**: Filter comments by category (Sales, HR, Marketing, Technical, etc.)
- **Sentiment Filter**: Filter by sentiment (Positive, Neutral, Negative)
- **Search**: Search across comments, authors, and video titles

#### Comments Table
View all comments with:
- Video Title
- Author
- Comment Text
- Category (color-coded badge)
- Sentiment (color-coded badge)
- Confidence Score

## 🏗️ Build for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

## 📁 Project Structure

```
User_Assistant_Dashboard/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   ├── loading.tsx          # Loading state component
│   └── page.tsx             # Main dashboard page
├── public/                  # Static assets
├── .gitignore              # Git ignore rules
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies and scripts
├── postcss.config.mjs      # PostCSS configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## 🎨 Customization

### Changing Colors

Edit the color schemes in `app/page.tsx`:

```typescript
const COLORS: Record<string, string> = {
  Sales: "#3b82f6",
  HR: "#8b5cf6",
  Marketing: "#ec4899",
  Technical: "#14b8a6",
  "General Feedback": "#f59e0b",
  Blocked: "#ef4444",
}
```

### Adding New Categories

1. Add the category to the `categories` array in `app/page.tsx`
2. Add a corresponding color in the `COLORS` object

### Modifying Sentiment Analysis

Update the `analyzeSentiment` function in `app/page.tsx` to customize the sentiment detection logic.

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
npm run dev -- -p 3001
```

### CSS Not Loading

If Tailwind CSS styles aren't loading:
1. Delete `.next` folder
2. Run `npm install` again
3. Restart the dev server

### Google Sheets API Errors

If you get API errors:
- Verify your API key is correct
- Ensure Google Sheets API is enabled in Google Cloud Console
- Check that your Sheet ID is correct
- Make sure the sheet is publicly accessible or properly authenticated


