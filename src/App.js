
import './App.css';
import Loginform from './Loginform';
import {BrowserRouter, Routes , Route} from 'react-router-dom';
import UserDashboard from './UserDashboard';

function App() {
  return (
   
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Loginform/>} />
      <Route path='/dashboard' element={<UserDashboard/>} />
    </Routes>
    
    </BrowserRouter>
  );
}

export default App;
