import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'


if (!localStorage.getItem('users')) {
localStorage.setItem('users', JSON.stringify([
    { email: "admin@college.com", password: "admin", role: "HOD", name: "Natarajan" }
]));
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)