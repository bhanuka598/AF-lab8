import './Banner.css';
import Button from './Button'; // Reusing your Button component!

const Banner = ({ 
  title, 
  subtitle, 
  image, 
  bgColor = '#646cff', 
  ctaText, 
  onCtaClick 
}) => {
  const bannerStyle = {
    backgroundColor: bgColor,
    backgroundImage: image ? `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${image})` : 'none',
  };

  return (
    <section className="banner" style={bannerStyle}>
      <div className="banner-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {ctaText && (
          <Button variant="primary" size="lg" onClick={onCtaClick}>
            {ctaText}
          </Button>
        )}
      </div>
    </section>
  );
};

export default Banner;
