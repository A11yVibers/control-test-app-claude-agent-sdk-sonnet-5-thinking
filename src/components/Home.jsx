function Home() {
  return (
    <section id="home" aria-labelledby="home-heading" className="section section--hero">
      <div className="section__inner hero">
        <div className="hero__text">
          <h1 id="home-heading">Dr. Maya Ortiz</h1>
          <p className="hero__title">
            Associate Professor of Computer Science, Lindholm University
          </p>
          <p>
            I develop machine learning (ML) methods for computational genomics, with a focus on
            models that stay interpretable to the biologists and clinicians who rely on them. My
            work sits at the intersection of statistics, systems biology, and human-centered
            artificial intelligence (AI).
          </p>
        </div>
        <img
          className="hero__photo"
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=480&h=480&q=80"
          alt="Portrait photo of Dr. Maya Ortiz smiling, wearing a grey blazer, seated in a bright office with large windows."
          width="480"
          height="480"
        />
      </div>
    </section>
  )
}

export default Home
