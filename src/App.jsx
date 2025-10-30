

import { useState } from 'react';
import './App.css';
import Timer from './components/Timer.jsx';
import ApiFetcher from './components/ApiFetcher.jsx';
import AutoContadorAleatorio from './components/AutoContadorAleatorio.jsx';
import ColorChanger from './components/ColorChanger.jsx';
import HoverBox from './components/HoverBox.jsx';
import SubmitForm from './components/SubmitForm.jsx';
import KeyDetector from './components/KeyDetector.jsx';
import ClickToDeleteList from './components/ClickToDeleteList.jsx';


function App() {
  

  const [contador, setContador] = useState(0);

  const [estaEncendido, setEstaEncendido] = useState(false);

  const [items, setItems] = useState(['Manzana', 'Banana']);

  const [textoInput, setTextoInput] = useState('');

  const handleMostrarAlerta = () => {
  alert('¡Hiciste clic en el botón!');
  };

  const handleAumentoAleatorio = () => {

    const numeroAleatorio = Math.floor(Math.random() * 10) + 1;

  
    setContador(valorAnterior => valorAnterior + numeroAleatorio);
  };

  const handleToggle = () => {

    setEstaEncendido(oncekiDurum => !oncekiDurum);
  };

  const handleAddItem = () => {
    const nuevoItem = `Item nuevo #${items.length + 1}`;
    setItems(estadoAnterior => [...estadoAnterior, nuevoItem]);
  };

  return (


    <div>
      <h1>Día 10: Eventos y Hooks (useState)</h1>
      
      <div className="card">
        <h2>Nivel 1, Görev 1: Contador Aleatorio</h2>
        

        <p className="counter-display">Número actual: {contador}</p>
        

        <button onClick={handleAumentoAleatorio}>
          Sumar número aleatorio (1-10)
        </button>
      </div>

      <div className="card">
        <h2>Nivel 1, Görev 2: Botón Toggle</h2>
        
       
        <p className="status-display">
          Estado actual: {estaEncendido ? 'Encendido' : 'Apagado'}
        </p>

        
        <button onClick={handleToggle} className={estaEncendido ? 'button-on' : 'button-off'}>
        {estaEncendido ? 'Apagar' : 'Encender'}
        ({estaEncendido ? 'Encendido' : 'Apagado'})
        </button>
      </div>

      <div className="card">
        <h2>Nivel 1, Tarea 3: Lista Dinámica</h2>
        
        <button onClick={handleAddItem}>
          Agregar Item
        </button>


        <ul>
          {items.map((item, index) => (

            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h2>Nivel 1, Tarea 4: Input Controlado</h2>

        <input
          type="text"
          className="form-input"
          placeholder="Escribe algo aquí..."
          
          value={textoInput}
        
          onChange={(e) => setTextoInput(e.target.value)}
        />
        <p className="input-display">
          Texto en el state: {textoInput}
        </p>
      </div>

      <div className="card">
        <h2>Nivel 2, Görev 1: API Fetcher (useEffect con [])</h2>
        <ApiFetcher />
      </div>

      <div className="card">
        <h2>Nivel 2, Görev 2: Timer (useEffect con Cleanup)</h2>
        <Timer />
      </div>

      <div className="card">
        <h2>Nivel 2, Görev 3: Auto Contador Aleatorio</h2>
        <AutoContadorAleatorio />
      </div>

      <div className="card">
        <h2>Nivel 2, Görev 4: Color Changer</h2>
        <ColorChanger />
      </div>

      <hr />
      <h2>Nivel 3: Eventos y Reacciones</h2>

        <div className="card">
        <h2>Nivel 3, Görev 3: Evento onClick (Simple)</h2>
        <p>Este botón usa un evento 'onClick' simple.</p>
        <button onClick={handleMostrarAlerta}>
          Mostrar Alerta
        </button>
      </div>

      <div className="card">
        <h2>Nivel 3, Görev 4: Eventos onMouseEnter/Leave</h2>
        <HoverBox />
      </div>

      <div className="card">
        <h2>Nivel 3, Görev 1: Formulario (onSubmit)</h2>
        <SubmitForm />
      </div>

      <div className="card">
        <h2>Nivel 3, Görev 2: Evento onKeyDown (useEffect)</h2>
        <p>Haz clic aquí (en la página) y presiona cualquier tecla:</p>
        <KeyDetector />
      </div>

      <hr />
      <h2>Extra</h2>
      
      <div className="card">
        <h2>Extra 2: Lista con Eliminación (Click)</h2>
        <ClickToDeleteList />
      </div>

    </div>
  );
}

export default App;