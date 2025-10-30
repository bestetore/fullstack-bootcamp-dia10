
import { useState } from 'react';

function HoverBox() {

  const [isHovered, setIsHovered] = useState(false);


  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };


  const boxStyle = {
    backgroundColor: isHovered ? '#00FFFF' : '#FF7F50', // Aqua veya Coral
    color: '#1a1a1a', // Koyu metin
    padding: '1rem',
    borderRadius: '8px',
    transition: 'background-color 0.3s', // Yumuşak geçiş
    cursor: 'pointer',
    textAlign: 'center',
    fontWeight: 'bold',
  };

  return (

    <div
      style={boxStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isHovered ? '¡Mouse ENCIMA!' : 'Pasa el mouse sobre mí'}
    </div>
  );
}

export default HoverBox;