export default function Projects() {
    return (
      <section className="projects">
        <h2>My Projects</h2>
        <div className="grid">
          <div className="card">
            < img src="/images/artwork1.jpg" alt="Art Work Example" className="card-img"/>
            <h3>Art Work</h3>
            <p>Showcase of paintings and artworks.</p >
          </div>
          <div className="card">
            < img src="/images/graphic1.jpg" alt="Graphic Design Example" className="card-img"/>
            <h3>Graphic Design</h3>
            <p>Branding, posters, and creative designs.</p >
          </div>
          <div className="card">
            < img src="/images/uiux1.jpg" alt="UI & UX Example" className="card-img"/>
            <h3>UI & UX</h3>
            <p>Interface design and user experience projects.</p >
          </div>
          <div className="card">
            < img src="/images/photo1.jpg" alt="Photography Example" className="card-img"/>
            <h3>Photography</h3>
            <p>Photography collections and experiments.</p >
          </div>
        </div>
      </section>
    )
  }