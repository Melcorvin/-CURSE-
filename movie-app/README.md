# 🔥 CINEMATIC INFERNO 🔥

A stunning movie search application with a fiery dark neon theme, built with React, Tailwind CSS, and the OMDb API.

## 🎬 Features

### Core Features
- **Search Movies**: Search for any movie using the OMDb API
- **Default Display**: Shows "Avengers" movies on page load
- **Movie Cards**: Beautiful cards with hover effects and ember animations
- **Detailed Movie Pages**: Click any poster to view full movie details
- **Responsive Design**: Mobile-first design that works on all devices

### Movie Details Include:
- 🎭 **Genre, Release Date, Runtime, Rating**
- ⭐ **IMDb Rating with heat-based glow** (higher ratings = hotter glow)
- 🎬 **Trailer Link** (opens YouTube search)
- 👥 **Cast & Crew** (Director, Writer, Actors)
- 🏆 **Awards & Ratings** from multiple sources
- 🌍 **Language & Country**
- 📖 **Full Plot Description**

### Design Features
- **Cinematic Inferno Theme**: Black background with flowing red/orange smoke waves
- **Ember Effects**: Pulsing flame glows on buttons and cards
- **Hover Animations**: Small ember particles float around movie cards on hover
- **Flickering Text**: "Now Showing" banner flickers like molten text
- **Rating Badges**: Glow intensity increases with higher ratings
- **Transparent Cards**: Glass-morphism effect with ember-like edges
- **Bold Tech-Metal Fonts**: Orbitron and Rajdhani fonts for that action/thriller vibe

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd movie-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **OMDb API** - Movie database API
- **Google Fonts** - Orbitron & Rajdhani fonts

## 📱 Mobile Optimization

The app is fully responsive and optimized for mobile devices:
- Touch-friendly interface
- Optimized layouts for small screens
- Fast loading times
- Smooth animations

## 🎨 Theme Customization

The cinematic inferno theme can be customized in:
- `tailwind.config.js` - Color palette and animations
- `src/index.css` - Custom CSS animations and effects

### Color Palette
- **Inferno Red**: `#ff4500`
- **Inferno Orange**: `#ff8c00`
- **Ember**: `#ff6347`
- **Background**: Pure black `#000000`

## 🔑 API Configuration

The app uses the OMDb API with the key: `6d9c4a5f`

To use your own API key, update the `API_KEY` constant in `src/App.jsx`:

```javascript
const API_KEY = 'your_api_key_here';
```

Get your free API key at: [http://www.omdbapi.com/apikey.aspx](http://www.omdbapi.com/apikey.aspx)

## 📂 Project Structure

```
movie-app/
├── public/
│   └── Favicon.png
├── src/
│   ├── components/
│   │   ├── Header.jsx          # App header with flickering title
│   │   ├── SearchBar.jsx       # Search input with ember glow
│   │   ├── MovieList.jsx       # Grid of movie cards
│   │   ├── MovieCard.jsx       # Individual movie card with hover effects
│   │   ├── MovieDetails.jsx   # Full movie details page
│   │   └── Footer.jsx          # Copyright footer
│   ├── App.jsx                 # Main app with routing and API logic
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles and animations
├── index.html
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.js              # Vite configuration
└── package.json
```

## 🎯 Component Overview

### Header
- Displays the app title with flickering animation
- "Now Showing" banner with molten text effect
- Clickable logo returns to home

### SearchBar
- Input field with ember glow on focus
- Search button with flame gradient
- Triggers movie search on submit

### MovieList
- Responsive grid layout (1-4 columns based on screen size)
- Loading spinner during API calls
- Error handling with user-friendly messages
- "No movies found" state

### MovieCard
- Movie poster with hover scale effect
- Ember particles appear on hover
- Title, year, and type badge
- Clickable to navigate to details page

### MovieDetails
- Full movie information display
- Back button to return to search
- Trailer link (YouTube search)
- Rating badges with heat-based glow
- Cast, crew, and additional info
- Responsive layout for mobile

### Footer
- Copyright information
- API attribution

## 🎭 Animations

### Smoke Wave Background
- Flowing red/orange gradients
- 20-second animation loop
- Creates atmospheric depth

### Flicker Effect
- Applied to title and "Now Showing" banner
- Simulates molten/fire text
- 2-second animation loop

### Ember Particles
- Float around movie cards on hover
- 4 particles per card
- Staggered animation delays

### Pulse Glow
- Applied to high-rated movies
- Pulsing shadow effect
- 2-second animation loop

### Rating Heat System
- **Cold** (< 6.0): Gray gradient, subtle glow
- **Warm** (6.0-7.4): Orange gradient, medium glow
- **Hot** (≥ 7.5): Red gradient, intense pulsing glow

## 🐛 Troubleshooting

### Movies not loading
- Check your internet connection
- Verify the API key is valid
- Check browser console for errors

### Styles not applying
- Clear browser cache
- Rebuild the project: `npm run build`
- Check that Tailwind CSS is properly configured

### Build errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 14 or higher

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Credits

- **Movie Data**: [OMDb API](http://www.omdbapi.com/)
- **Fonts**: [Google Fonts](https://fonts.google.com/)
- **Icons**: Emoji (no icon libraries used)
- **Design Inspiration**: FMovies and action/thriller movie aesthetics

## 🔥 Enjoy the Cinematic Inferno Experience! 🔥
