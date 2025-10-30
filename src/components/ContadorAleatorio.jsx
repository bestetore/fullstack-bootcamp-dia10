// src/components/ContadorAleatorio.jsx

// 1. MANTIK: "Hafıza" kancasını (hook) React'ten import et.
import { useState } from 'react';

function ContadorAleatorio() {

  // 2. MANTIK (State):
  //    'contador' (sayaç) için bir "hafıza" oluştur.
  //    Başlangıç değeri (useState) 0 olsun.
  //    'contador' -> mevcut değeri okumak için
  //    'setContador' -> değeri GÜNCELLEMEK için (ve yeniden render'ı tetiklemek için)
  const [contador, setContador] = useState(0);

  // 3. MANTIK (Olay - Event):
  //    Butona tıklandığında bu fonksiyon çalışacak.
  const handleIncrementar = () => {
    // Rastgele bir sayı (1-10 arası) üret
    const numeroAleatorio = Math.floor(Math.random() * 10) + 1;

    // 4. MANTIK (State Güncellemesi):
    //    Hafızayı güncelle. React'e "yeniden çiz" komutu ver.
    //    ÖNEMLİ: setContador(contador + numeroAleatorio)
    //    "Mevcut hafızayı (contador) al, rastgele sayıyı ekle ve
    //     sonucu YENİ state olarak ata."
    setContador(contador + numeroAleatorio);
  };

  return (
    <div className="card">
      <h2>Nivel 1, Görev 1: Contador Aleatorio</h2>

      {/* 5. GÖRÜNÜM (JSX): 'contador' state'ini ekrana bas */}
      <h3>Valor: {contador}</h3>

      {/* 6. OLAY (Event): Butona tıklandığında 'handleIncrementar'ı çalıştır */}
      <button className="custom-button" onClick={handleIncrementar}>
        Aumentar (Random 1-10)
      </button>
    </div>
  );
}

export default ContadorAleatorio;