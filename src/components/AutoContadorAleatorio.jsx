
import { useState, useEffect } from 'react';

function AutoContadorAleatorio() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const numeroAleatorio = Math.floor(Math.random() * 10) + 1;

      setContador(c => c + numeroAleatorio);
    }, 1000); 


    return () => clearInterval(intervalId);
  }, []); 

  return (
    <p className="counter-display">
      Contador aleatorio: {contador}
    </p>
  );
}

export default AutoContadorAleatorio;