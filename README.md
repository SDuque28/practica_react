# Práctica React - Interactive Web Applications

- Created by: Santiago Duque Robledo y Cesar David Arias Posada

A modern React application featuring interactive tools including a BMI Calculator, Rock-Paper-Scissors game, and educational content about React fundamentals.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Components](#components)
- [Routes](#routes)
- [Authors](#authors)

## Overview

This project is a comprehensive React application built with React Router and Vite, showcasing modern web development practices. It includes three main interactive sections: an educational homepage with React Q&A, a Body Mass Index (BMI) calculator with health recommendations, and an engaging Rock-Paper-Scissors game with statistics tracking.

## Features

### 1. **Inicio (Home)**
- Educational content about React fundamentals
- Q&A format covering key React concepts
- Topics include: JSX, Components, Hooks, State, Props, and more
- Clean, organized presentation of information

### 2. **IMC Calculator (BMI Calculator)**
- Interactive sliders for height and weight input
- Real-time BMI calculation
- Visual color-coded BMI categories:
  - Underweight (Red)
  - Normal weight (Green)
  - Overweight (Orange)
  - Obesity levels I, II, III (Various reds)
- Ideal weight range recommendations
- Personalized health tips based on BMI category
- Numeric input fields for precise measurements
- Metric system support (cm/kg)

### 3. **PPT Game (Rock-Paper-Scissors)**
- Interactive gameplay against computer opponent
- Visual choice display with custom icons
- Real-time game animations
- Comprehensive statistics tracking:
  - Wins, losses, and ties
  - Win rate percentage
  - Current winning streak
  - Total games played
  - Last 10 games history with visual indicators
- LocalStorage persistence for statistics
- Reset functionality for statistics
- Responsive design with modern UI

### 4. **Sidebar Profile**
- Toggle between two user profiles
- Display user information:
  - Name and role
  - Profile picture
  - Email and GitHub profile
  - Phone number
  - User description
- Modern card-based design
- Smooth transitions between profiles

## Technologies

- **React 18+** - Core framework
- **React Router** - Client-side routing
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties
- **LocalStorage API** - Data persistence
- **Google Fonts (Montserrat)** - Typography

## Project Structure

```
project/
├── routes/
│   ├── Inicio/
│   │   ├── Inicio.tsx          # Home page with React Q&A
│   │   └── Inicio.css
│   ├── IMC/
│   │   ├── IMC.tsx             # BMI Calculator component
│   │   └── IMC.css
│   └── PPT/
│       ├── PPT.tsx             # Rock-Paper-Scissors game
│       ├── PPT.css
│       └── images/
│           ├── rock.png
│           ├── paper.png
│           ├── scissors.png
│           └── data.png
├── components/
│   ├── Header/
│   │   ├── Header.tsx          # Navigation header
│   │   └── Header.css
│   ├── SideBar/
│   │   ├── SideBar.tsx         # User profile sidebar
│   │   ├── Sidebar.css
│   │   └── images/
│   │       ├── santiago.png
│   │       └── cesar.png
│   └── QuestionItem/
│       ├── QuestionItem.tsx    # Reusable question component
│       └── QuestionItem.css
├── root.tsx                     # Root layout component
├── routes.ts                    # Route configuration
└── app.css                      # Global styles
```

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Steps

1. Clone the repository:
```bash
git clone <repository-url>
cd practica-react
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## Usage

### BMI Calculator

1. Navigate to the **IMC** section from the header
2. Adjust the height slider (100-250 cm) or enter a precise value
3. Adjust the weight slider (30-200 kg) or enter a precise value
4. View your BMI result with color-coded category
5. Check the ideal weight range recommendation
6. Read personalized health tips based on your BMI

### Rock-Paper-Scissors Game

1. Navigate to the **PPT** section from the header
2. Click on Rock, Paper, or Scissors to make your choice
3. Watch the computer make its selection
4. View the game result (Win, Lose, or Tie)
5. Track your statistics in the right panel
6. Review your last 10 games in the history section
7. Reset statistics if desired

### Profile Sidebar

- Click **Persona 1** or **Persona 2** buttons to switch between user profiles
- View detailed information about each team member

## Components

### Header
Navigation component with links to all main sections using React Router's NavLink for active state styling.

### Sidebar
User profile display component with toggle functionality between two profiles, featuring profile images and detailed user information.

### QuestionItem
Reusable component for displaying question-answer pairs in a consistent format.

### IMC (BMI Calculator)
Comprehensive BMI calculation tool with:
- Range sliders for input
- Numeric input fields
- Real-time BMI calculation
- Category classification
- Health recommendations

### PPT (Rock-Paper-Scissors)
Interactive game component with:
- Choice selection interface
- Animation during computer "thinking"
- Result display
- Statistics tracking and persistence
- Game history visualization

## Routes

- `/` or `/inicio` - Home page with React Q&A
- `/IMC` - BMI Calculator
- `/PPT` - Rock-Paper-Scissors Game

## Authors

### Santiago Duque
- **Role:** Administrador
- **Email:** santiago.duquer@autonoma.edu.co
- **Phone:** 3217008773
- **GitHub:** [github.com/SDquue28](https://github.com/SDquue28)

### Cesar David Arias
- **Role:** Usuario
- **Email:** cesar.ariasp@autonoma.edu.co
- **Phone:** 3116355586
- **GitHub:** [github.com/elcesar172006](https://github.com/elcesar172006)

## Design Features

- **Color Scheme:** Purple accent (#bcb4ff) with dark backgrounds (#222223)
- **Typography:** Montserrat font family for modern, clean look
- **Responsive Design:** Adapts to different screen sizes
- **Smooth Animations:** Hover effects and transitions throughout
- **Visual Feedback:** Color-coded results and interactive elements

## Educational Content

The home page covers essential React topics:
- What is React?
- Component Architecture (CBA)
- Transpilation Process
- JSX syntax
- React Hooks
- Vite build tool
- State management
- Props

## Data Persistence

The Rock-Paper-Scissors game uses LocalStorage to persist:
- Game statistics (wins, losses, ties, total)
- Game history (last 10 results)
- Win streaks

Data persists across browser sessions and page refreshes.
