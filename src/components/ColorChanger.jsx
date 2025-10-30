
import { useState, useEffect } from 'react';

function ColorChanger() {

  const [color, setColor] = useState('#242424'); 

  const getRandomColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16);
  };

  useEffect(() => {

    const intervalId = setInterval(() => {
      const nuevoColor = getRandomColor();
      setColor(nuevoColor);
    }, 3000); // 3000ms = 3 saniye

    // Temizlik fonksiyonu
    return () => clearInterval(intervalId);
  }, []); // Sadece 1 kez çalıştır


  return (
    <div 
      style={{ 
        backgroundColor: color, 
        padding: '1rem', 
        borderRadius: '8px',
        transition: 'background-color 0.5s' // Yumuşak geçiş
      }}
    >
      <p>El color de fondo de este div cambia cada 3 segundos.</p>
      <p>Color actual: {color}</p>
    </div>
  );
}

export default ColorChanger;