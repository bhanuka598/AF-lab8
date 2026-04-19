import './Card.css';

const Card = ({ image, title, description, price }) => {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        {price && <span className="card-price">${price}</span>}
        <button className="card-button">Learn More</button>
      </div>
    </div>
  );
};

export default Card;
