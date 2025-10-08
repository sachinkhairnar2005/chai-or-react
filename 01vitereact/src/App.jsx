import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Chai from './chai'


import './App.css'

export default function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Hi, I'm Sachin 👋</h1>
        <p className="text-lg md:text-2xl text-gray-300 max-w-xl mb-6">
          A passionate Frontend Developer learning React & TailwindCSS 🚀
        </p>
        <a
          href="#contact"
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg text-lg font-medium shadow-md"
        >
          Contact Me
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>
        <p className="text-gray-300 text-lg leading-relaxed text-center">
          I am learning web development and building projects with React, Vite, and TailwindCSS.
          My goal is to become a professional frontend developer and create amazing user
          experiences. I love solving coding challenges on LeetCode and learning new technologies.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-800 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
        <p className="text-gray-400 mb-6">Let’s build something great together 💻</p>
        <a
          href="mailto:sachin@example.com"
          className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg text-lg font-medium shadow-md"
        >
          Email Me
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Sachin Khairnar. All rights reserved.
      </footer>
    </div>
  )
}
