import './Button.css';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', // primary, secondary, outline, danger
  size = 'md',        // sm, md, lg
  type = 'button' 
}) => {
  return (
    <button 
      type={type} 
      className={`btn btn-${variant} btn-${size}`} 
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
