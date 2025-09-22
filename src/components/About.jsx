import "../App.css";

const About = ({ title, description }) => {
  return (
    <section id="about" className="section">
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
};

export default About;
