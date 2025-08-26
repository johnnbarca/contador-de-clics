
import './App.css';
import Boton from './components/Boton';
import Contador from './components/Contador';
import { useState } from 'react';

function App() {

  const [numClic,setNumClic] = useState(0);

  const manejarClic = () => {
    setNumClic(numClic + 1);
  }

  const reiniciarContador = () => {
    setNumClic(0);
  }

  return (
    <div className="App">
  
      <div className='contenedor-principal'>

        <Contador numClic={numClic} />

        <Boton 
        texto='Clic' 
        esBotonDeClic={true} 
        manejarClic={manejarClic} />
              
        <Boton 
        texto='Reiniciar' 
        esBotonDeClic={false} 
        manejarClic={reiniciarContador} />
        
      </div>
    </div>
  );
}

export default App;
