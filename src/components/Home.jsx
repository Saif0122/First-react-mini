import '../App.css';


function Header ({title, description}) {
  return (
    <section id="home" className="home-section">
      <div className="overlay">
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="buttons">
          <a href="#about" className="btn">Learn More</a>
          <a href="#contact" className="btn secondary">Get in Touch</a>
        </div>
      </div>
    </section>
    
  );
}


export default Header;
