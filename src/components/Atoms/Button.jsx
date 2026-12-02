const Button = ({ className = "", title, type = "button", onClick }) => {
  return (
    <button type={type} onClick={onClick} className={className}>
      {title}
    </button>
  );
};

export default Button;
