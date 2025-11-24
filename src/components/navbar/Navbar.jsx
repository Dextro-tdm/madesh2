import "./Navbar.css";
import { useDispatch, useSelector } from 'react-redux';
import { setPage, logout } from '../../redux/CreateSlice';

function Navbar() {
  const dispatch = useDispatch();
  const currentPage = useSelector((state) => state.user.currentPage);

  return (
    <div className="sidebar">
      <div className="sidebar-profile">
        <div className="profile-avatar">KM</div>
        <h3 className="profile-name">Kamil Madesh</h3>
        <p className="profile-role">Admin</p>
      </div>
      <nav className="menu">
        <button
          onClick={() => dispatch(setPage('dashboard'))}
          className={`menu-item ${currentPage === 'dashboard' ? 'active' : ''}`}
        >
          🏠 Home
        </button>
        <button
          onClick={() => dispatch(setPage('student'))}
          className={`menu-item ${currentPage === 'student' ? 'active' : ''}`}
        >
          👨‍🎓 Students
        </button>
        <button
          onClick={() => dispatch(setPage('payment'))}
          className={`menu-item ${currentPage === 'payment' ? 'active' : ''}`}
        >
          💳 Payment
        </button>
        <button className="menu-item">📊 Report</button>
        <button className="menu-item">⚙️ Settings</button>
        <button onClick={() => dispatch(logout())} className="menu-item">
          🚪 Logout
        </button>
      </nav>
    </div>
  );
}

export default Navbar;