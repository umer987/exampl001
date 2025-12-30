import React from 'react'
import Hero from './components/Hero'
import LawCategories from './components/LawCategories'
import Lawyers from './components/Lawyers'

export default function App(){
  return (
    <div className="app-root">
      <Hero />
      <main>
        <LawCategories />
        <Lawyers />
      </main>
    </div>
  )
}
