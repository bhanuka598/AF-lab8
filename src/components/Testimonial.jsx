import './Testimonial.css';

const Testimonial = ({ quote, name, role, photo }) => {
  return (
    <div className="testimonial-card">
      <div className="quote-icon">“</div>
      <p className="testimonial-text">{quote}</p>
      <div className="testimonial-user">
        <img src={photo} alt={name} className="user-photo" />
        <div className="user-info">
          <h4 className="user-name">{name}</h4>
          <span className="user-role">{role}</span>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
