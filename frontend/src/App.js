import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Home from './pages/Home';
import RequireAuth from './components/RequireAuth';
import RequireRole from './components/RequireRole';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={ <RequireAuth><Profile /></RequireAuth>}/>
        <Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
{/*         
        <Route
          path="/leave"
          element={
            <RequireAuth>
              <RequireRole allowed={['employee']}>
                <LeaveRequest />
              </RequireRole>
            </RequireAuth>
          }
        /> */}
      </Routes>
      
    </Router>
  );
}

export default App;