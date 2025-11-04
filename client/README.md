# Set up for creating project
- npm create vite@latest
- choose y
- project name: client(as your choice)
- Select a framework: React
- Select a varient: JavaScript
- use rolldown-vite (Experimental)?: No
-  Install with npm and start now?: Yes

# set your project
- delete App.css
- clear App.jsx and then write rafce for basic structure
- clear index.css
- go in index.html and update your title

# install packages
- npm install lucide-react
- npm install react-router-dom

# set up tailwind css
- npm install tailwindcss @tailwindcss/vite
- paste this line (import tailwindcss from '@tailwindcss/vite') in vite.config.js and use it .
- paste this line (@import "tailwindcss";) in index.css
- paste this line (@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');) in index.css it is use for fonts
-

# App.js setting
- import {BrowserRouter} from "react-router-dom;
- BrowserRouter use instead of StrictMode

# for UI Component
- prebuiltui