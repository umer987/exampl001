import React from 'react'

const categories = [
  {key:'criminal', title:'Criminal Law', desc:'Rights, procedures and defense.', icon:'⚖️'},
  {key:'property', title:'Property Law', desc:'Ownership, disputes, transfers.', icon:'🏠'},
  {key:'marital', title:'Marital Law', desc:'Family matters and divorce.', icon:'💍'},
  {key:'inheritance', title:'Inheritance Law', desc:'Wills, succession and shares.', icon:'🌿'}
]

export default function LawCategories(){
  return (
    <section className="categories">
      <h2 className="section-title">Law Library & Categories</h2>
      <p className="section-sub">Quickly browse legal domains tailored for Urdu speakers.</p>
      <div className="cards">
        {categories.map(c=> (
          <article className="cat-card" key={c.key}>
            <div className="icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
