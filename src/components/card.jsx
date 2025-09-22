import '../App.css';

function Cards({heading, image, title, description}) {
  return (
    <div className="card-container">
      <h1> {heading} </h1>
      <div className="card">
        <img src={image}/>
        <h1>{title}</h1>
        <p>{description}</p>
        <button className="btn">See More</button>
      </div>
    </div>
  );
}



export default Cards;