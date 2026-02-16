# 🎬 Movie Search App

A modern, responsive movie search application built with React and Vite. Search for movies, view details, and manage your favorite movies list using the OMDB API.

## 🌟 Features

- **Movie Search**: Search for any movie using the OMDB API
- **Dynamic Results**: Real-time movie search with loading states
- **Favorites Management**: Add and remove movies from your favorites list
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Error Handling**: Graceful error messages for better user experience
- **Movie Posters**: Display movie posters with fallback placeholders

## 🚀 Technologies Used

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **OMDB API** - Movie database for fetching movie data
- **CSS3** - Custom styling and responsive design
- **ESLint** - Code quality and consistency

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- Internet connection (for API calls)

## 🛠️ Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Movie-Reactproject
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎯 Project Structure

```
Movie-Reactproject/
├── src/
│   ├── App.jsx              # Main application component
│   ├── App.css              # Main application styles
│   ├── MovieCard.jsx        # Reusable movie card component
│   ├── SearchBar.jsx        # Search input component
│   ├── main.jsx            # Application entry point
│   ├── index.css           # Global styles
│   └── assets/             # Static assets
├── public/                  # Public assets
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
├── package.json            # Project dependencies
└── README.md               # Project documentation
```

## 🔑 API Configuration

This project uses the OMDB API (Open Movie Database). The application comes with a demo API key included. For production use, you should:

1. Get your own API key from [OMDB API](http://www.omdbapi.com/apikey.aspx)
2. Replace the API key in `src/App.jsx`:

```javascript
const API_KEY = "your_api_key_here";
```

## 💡 Key React Concepts Demonstrated

- **Hooks**: `useState`, `useEffect` for state management
- **Props**: Passing data between parent and child components
- **Event Handling**: Form submissions and button clicks
- **Conditional Rendering**: Display different UI based on state
- **Async Operations**: Fetching data from external API
- **Component Composition**: Building reusable, modular components

## 🎨 Features Overview

### Search Functionality

- Type movie name in the search bar
- Press Enter or click Search button
- Results display instantly with posters and year

### Favorites System

- Click "Add to Favorites" on any movie card
- Favorites section appears below search results
- Click "Remove from Favorites" to remove movies
- Favorites persist during the session

### User Experience

- Loading indicator during API calls
- Error messages for failed searches
- Empty state messages
- Click app title to return to home (Avengers default)

## 🎓 Learning Objectives

This project demonstrates:

1. Making asynchronous API calls in React
2. Managing component state with React hooks
3. Passing props between components
4. Implementing CSS styling in React
5. Handling user input and form submissions
6. Error handling and loading states
7. Building a responsive UI

## 🚧 Future Enhancements

Potential features to add:

- Movie details modal with more information
- Persistent favorites using localStorage
- Pagination for search results
- Sort and filter options
- Movie ratings display
- Dark/Light theme toggle
- Share favorites functionality

## 📝 License

This project is part of a Coursera Guided Project for learning purposes.

## 🙏 Acknowledgments

- Movie data provided by [OMDB API](http://www.omdbapi.com/)
- Built with [React](https://react.dev/) and [Vite](https://vitejs.dev/)
- Part of Coursera React Guided Project course

## 🐛 Known Issues

- Favorites are not persisted after page refresh
- Limited to 10 results per search (API limitation)

## 📧 Support

For questions or issues, please refer to the Coursera course discussion forums or create an issue in the repository.

---

**Happy Coding! 🎉**
