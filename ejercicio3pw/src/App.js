import logo from './logo.svg';
import Saludo from './Saludo.js';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Mario Izaguirre 1170522
        </p>
        <Saludo nombre = "Mario Izaguirre"/>
      </header>
    </div>
  );
}

export default App;
