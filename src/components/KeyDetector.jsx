
import { useState, useEffect } from 'react';

function KeyDetector() {
  const [tecla, setTecla] = useState('');

  useEffect(() => {
    const handleKeyDown = (event) => {
      console.log('Tecla presionada:', event.key);
      setTecla(event.key); 
    };

  
    window.addEventListener('keydown', handleKeyDown);

   
    return () => {
      console.log('Limpiando listener de keydown...');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []); 

  return (
    <p className="input-display">
      Última tecla presionada: {tecla}
    </p>
  );
}

export default KeyDetector;