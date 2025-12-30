import React from 'react'

const lawyers = [
  {name:'Aisha Khan', role:'Family Law', phone:'+92XXXXXXXXX', whatsapp:'https://wa.me/92XXXXXXXXX'},
  {name:'Bilal Ahmed', role:'Criminal Defense', phone:'+92XXXXXXXXX', whatsapp:'https://wa.me/92XXXXXXXXX'},
  {name:'Sana Riaz', role:'Property Law', phone:'+92XXXXXXXXX', whatsapp:'https://wa.me/92XXXXXXXXX'}
]

export default function Lawyers(){
  return (
    <section className="lawyers">
      <h2 className="section-title">Find Lawyers</h2>
      <p className="section-sub">Connect with vetted lawyers — contact directly via WhatsApp.</p>
      <div className="profile-grid">
        {lawyers.map((l,i)=> (
          <div className="profile-card" key={i}>
            <div className="avatar" aria-hidden />
            <div className="profile-info">
              <h4>{l.name}</h4>
              <p className="role">{l.role}</p>
              <a className="whatsapp" href={l.whatsapp} target="_blank" rel="noreferrer">Contact via WhatsApp</a>
            </div>
          </div>
        ))}
      </div>
      <div className="team">
        <h3>Team</h3>
        <div className="team-grid">
          <div className="team-card">Developer 1</div>
          <div className="team-card">Developer 2</div>
          <div className="team-card">Developer 3</div>
          <div className="team-card">Developer 4</div>
        </div>
      </div>
    </section>
  )
}
