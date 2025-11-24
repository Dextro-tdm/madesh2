import { useState } from 'react';
import "./Signin.css";
import { useDispatch } from 'react-redux';
import { login, setPage } from '../../redux/CreateSlice';

function Signin() {
  const [name, setName] = useState('');
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (name.toLowerCase() !== 'muhamad') {
      alert('muhamad deb yozing! Keyin kiradi!');
      return;
    }
    dispatch(login());
    dispatch(setPage('dashboard'));
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h2 className="auth-title">Parol"muhamad"</h2>
        <p className="auth-subtitle">Marxamat</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ismni kiriting"
          className="auth-input"
        />
        <button onClick={handleLogin} className="auth-btn">
          Sign In
        </button>
      </div>
    </div>
  );
}

export default Signin;
