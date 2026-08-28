import { profile } from '../data/siteData.js'

export default function Home() {
  return (
    <section id="home" className="section hero">
      <div className="hero__text">
        <p className="hero__eyebrow">Welcome</p>
        <h1>{profile.name}</h1>
        <h2 className="hero__title">{profile.title}</h2>
        <p className="hero__bio">{profile.shortBio}</p>
        <div className="hero__cta">
          <a className="btn btn--primary" href="#research">
            View Research
          </a>
          <a className="btn btn--secondary" href="#contact">
            Get in Touch
          </a>
        </div>
      </div>
      <div className="hero__photo">
        <img src={profile.photoUrl} alt={profile.photoAlt} width="240" height="240" />
      </div>
    </section>
  )
}
