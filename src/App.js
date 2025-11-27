import './App.css';
import WeatherMainComponent from './components/WeatherMainComponent';
import {BrowserRouter, NavLink, Route, Routes} from 'react-router-dom';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WeatherMainComponent />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
