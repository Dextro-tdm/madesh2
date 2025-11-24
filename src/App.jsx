import './App.css';
import Navbar from './components/navbar/Navbar';
import Signin from './components/signin/Signin';
import { Dashboard, Students, Payment } from './components/banner/Banner';
import { useSelector } from 'react-redux';

function App() {
  const loggedIn = useSelector((state) => state.user.loggedIn);
  const currentPage = useSelector((state) => state.user.currentPage);

  if (!loggedIn) {
    return <Signin />;
  }

  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-content">
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'student' && <Students />}
        {currentPage === 'payment' && <Payment />}
      </div>
    </div>
  );
}

export default App;
