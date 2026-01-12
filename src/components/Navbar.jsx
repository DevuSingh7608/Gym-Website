import React from 'react'

export default function Navbar() {
  return (
    <div>
        <nav className="navbar">
            <h2 className="logo">FitLife GYM</h2>
            <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#plans">Plans</a></li>
                <li><a href="#trainers">Trainers</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
      
    </div>
  )
}
