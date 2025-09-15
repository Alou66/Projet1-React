// import logo from './logo.svg';
import './App.css';
import Accessoire from './components/Accesoire';
import Prix from './components/Prix';
import Produit from './components/Produit';


function App() {
  return  <>
    <div className="App">
      <Produit/>
      <Accessoire/>
      <Prix/>

      </div> 
   </>



    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>

  
}

export default App;
