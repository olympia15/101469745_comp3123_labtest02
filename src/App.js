import './App.css';
import WeatherComponent from './components/WeatherComponent';
import {BrowserRouter, NavLink, Route, Routes} from 'react-router-dom';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WeatherComponent />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
