
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Increment from './Increment.jsx';
import Decrement from './Decrement.jsx';
import Compteur from './Compteur.jsx';
import { CompteurProvider } from './ConpteurContext.jsx';

function App() {
  

  return (
    <>
     <CompteurProvider>
    
      <Increment />
      <Compteur />
      <Decrement />
      
     </CompteurProvider>
      
    </>
    
  );
}

export default App;
