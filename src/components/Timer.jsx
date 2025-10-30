
import { useState, useEffect } from 'react';

function Timer() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
  const intervalId = setInterval(() => {
    setSegundos(s => s + 1);
  }, 1000);

  // 3. MANTIK (Temizlik Fonksiyonu - DOĞRU HALİ):
  return () => {
    console.log('Timer temizleniyor...');
    // BU SATIRI BURAYA, 'return' BLOĞUNUN İÇİNE TAŞI
    clearInterval(intervalId); 
  }; // <-- Temizlik fonksiyonu burada bitmeli

}, []);

  return (
    <p className="counter-display">
      Segundos transcurridos: {segundos}
    </p>
  );
}

export default Timer;