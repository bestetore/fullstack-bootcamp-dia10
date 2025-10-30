// src/components/ClickToDeleteList.jsx
import { useState } from 'react';

// Başlangıç verisi component'in içinde
const initialList = [
  { id: 1, text: "Hacer clic para eliminarme" },
  { id: 2, text: "Elemento 2" },
  { id: 3, text: "Elemento 3" },
  { id: 4, text: "Elemento 4" },
];

function ClickToDeleteList() {
  // 1. MANTIK (State): Listeyi hafızada tut
  const [items, setItems] = useState(initialList);

  // 2. MANTIK (Handler):
  //    Bu fonksiyon Nivel 2'deki 'handleEliminarTarea' ile aynı
  const handleDelete = (idToDelete) => {
    // 3. MANTIK (DEĞİŞMEZLİK):
    //    State'i, 'idToDelete' ID'si DIŞINDAKİ tüm elemanları
    //    içeren YENİ bir dizi ile güncelle.
    setItems(currentItems => 
      currentItems.filter(item => item.id !== idToDelete)
    );
  };

  return (
    <div>
      <p>Haz clic en un elemento para eliminarlo:</p>
      <ul className="clickable-list">
        {items.map(item => (
          // 4. MANTIK (Olay):
          //    'onClick' olayını doğrudan <li>'ye ekle
          <li 
            key={item.id}
            onClick={() => handleDelete(item.id)}
          >
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClickToDeleteList;