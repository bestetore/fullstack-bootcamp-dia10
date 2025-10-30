
import { useState, useEffect } from 'react';

function ApiFetcher() {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    console.log('API Çağrısı yapılıyor...');
    fetch('https://jsonplaceholder.typicode.com/posts/1') // Örnek bir API
      .then(response => response.json()) // Cevabı JSON'a çevir
      .then(json => {
        setData(json);
        setLoading(false); // Yüklemeyi bitir
      });
  }, []); 


  if (loading) {
    return <p>Cargando datos desde la API...</p>;
  }

  return (
    <div>
      <h3>{data.title}</h3>
      <p>{data.body}</p>
    </div>
  );
}

export default ApiFetcher;