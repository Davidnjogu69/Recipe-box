# 🍽️ Recipe Box

Recipe Box is a modern React single-page application built with Vite that enables users to discover, search, and save cooking recipes. It demonstrates real-world frontend engineering concepts including routing, global state management, API integration, and reusable UI components.

---

## 🚀 Features

* Multi-page navigation using React Router
* Home page with dynamic user greeting and saved recipe count
* Recipes page powered by live MealDB API
* Real-time search filtering of recipes
* Add and remove favourites with global state (Context API)
* Persistent UI updates across all pages
* Responsive and reusable component architecture
* Protected 404 page for unknown routes

---

## 🧱 Tech Stack

* React (Vite)
* React Router DOM
* Context API (Global State Management)
* JavaScript (ES6+)
* CSS Modules
* MealDB API (Free public API)

---

## 📁 Project Structure

```text
src/
  context/
    FavouritesContext.jsx

  layouts/
    RootLayout.jsx
    RootLayout.module.css

  pages/
    Home.jsx
    Recipes.jsx
    Favourites.jsx
    NotFound.jsx

  components/
    Navbar.jsx
    Navbar.module.css
    RecipeCard.jsx
    RecipeCard.module.css

  App.jsx
  main.jsx
  index.css
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone <repo-url>
cd recipe-box
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Router

```bash
npm install react-router-dom
```

### 4. Run Development Server

```bash
npm run dev
```

---

## 🌐 API Integration

This project uses the free MealDB API:

```
https://www.themealdb.com/api/json/v1/1/search.php?s=
```

No API key required.

Each recipe includes:

* Meal name
* Category
* Area (country of origin)
* Image
* Instructions

---

## 🧠 Core Concepts Demonstrated

### 1. Routing

* RootLayout with nested routes
* Pages: Home, Recipes, Favourites, 404

### 2. Global State (Context API)

* Favourites stored globally
* addFavourite / removeFavourite logic
* Duplicate prevention using idMeal

### 3. API Handling

* Fetch on component mount using useEffect
* Loading and error states
* Data transformation and rendering

### 4. Search Functionality

* Live filtering using controlled input
* Case-insensitive matching

### 5. Component Design

* Reusable RecipeCard component
* Navbar with dynamic badge
* Modular CSS styling per component

---

## 📊 Key Functional Flows

### Add Favourite Flow

1. User clicks “Add to Favourites”
2. Recipe is checked for duplicates
3. Added to global state
4. Navbar badge updates instantly

### Search Flow

1. User types in search bar
2. Recipes filtered in real time
3. UI updates instantly without refresh

### Remove Favourite Flow

1. User clicks remove
2. Item removed from context state
3. Home + Navbar + Favourites update instantly

---

## 🧪 Validation Checklist

* [x] Routes work: `/`, `/recipes`, `/favourites`
* [x] API loads successfully
* [x] Search filters correctly
* [x] Favourites persist across pages
* [x] Duplicate prevention works
* [x] Navbar badge updates in real time
* [x] 404 page renders correctly

---

## 📈 Future Improvements

* LocalStorage persistence for favourites
* Pagination for recipes
* Recipe details page
* Dark mode toggle
* Skeleton loaders for API fetch
* Animation transitions between pages

---

## 👨‍💻 Author

Built by David as part of a React advanced practice challenge focused on real-world frontend architecture and state management.
