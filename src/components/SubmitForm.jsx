// src/components/SubmitForm.jsx
import { useState } from 'react';

function SubmitForm() {
  // 1. MANTIK (State):
  //    Biri input'u kontrol etmek (Nivel 1, Görev 4 gibi),
  //    diğeri gönderilen değeri göstermek için iki state.
  const [texto, setTexto] = useState('');
  const [valorEnviado, setValorEnviado] = useState('');

  // 2. MANTIK (Olay Yöneticisi - onSubmit):
  const handleSubmit = (event) => {
    // 3. MANTIK (preventDefault):
    //    ÇOK ÖNEMLİ: Formun sayfayı yenilemesini engelle.
    event.preventDefault();

    // Input'taki anlık değeri 'valorEnviado' state'ine aktar.
    setValorEnviado(texto);

    // (Opsiyonel) Input'u temizle.
    setTexto('');
  };

  return (
    // 1. ÇÖZÜM: Kapsayıcı Fragment BAŞLANGICI
    <>
      {/* Artık bu <form> bir "çocuk" element */}
      <form onSubmit={handleSubmit} className="form-inline">
        <input
          type="text"
          className="form-input"
          placeholder="Escribe algo..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>

      {/* Bu <p> de aynı seviyede bir "çocuk" element */}
      <p className="input-display">
        Valor enviado: {valorEnviado}
      </p>
    </> // <-- Kapsayıcı Fragment BİTİŞİ
  ); // <-- return burada bitmeli
}

export default SubmitForm;