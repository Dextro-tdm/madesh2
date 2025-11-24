import { useState } from 'react';
import "./Banner.css";
import { useDispatch, useSelector } from 'react-redux';
import { addStudent, removeStudent, updateStudent } from '../../redux/CreateSlice';

export function Dashboard() {
  const students = useSelector((state) => state.user.students);
  
  return (
    <div className="page-content">
      <div className="page-search">
        <input type="text" placeholder="Search..." className="page-input" />
      </div>
      <h1 className="page-title">Dashboard</h1>
      <div className="dashboard-cards">
        <div className="card">
          <h3 className="card-label">Talabalar</h3>
          <p className="card-value">{students.length}</p>
        </div>
        <div className="card">
          <h3 className="card-label">Kurslar</h3>
          <p className="card-value">13</p>
        </div>
        <div className="card">
          <h3 className="card-label">Summa</h3>
          <p className="card-value">595,000</p>
        </div>
      </div>
    </div>
  );
}

export function Students() {
  const dispatch = useDispatch();
  const students = useSelector((state) => state.user.students);
  
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', email: '', address: '', phone2: ''
  });
  const [editId, setEditId] = useState(null);

  const addOrUpdate = () => {
    if (editId !== null) {
      dispatch(updateStudent({ ...form, id: editId }));
      setEditId(null);
    } else {
      dispatch(addStudent({ ...form, id: Date.now() }));
    }
    setForm({ firstName: '', lastName: '', phone: '', email: '', address: '', phone2: '' });
  };

  const handleRemove = (id) => {
    dispatch(removeStudent(id));
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditId(student.id);
  };

  return (
    <div className="page-content">
      <div className="page-search">
        <input type="text" placeholder="Search..." className="page-input" />
      </div>
      <div className="students-grid">
        <div className="student-form">
          <h2 className="form-title">Talaba qo'shish</h2>
          <div className="form-fields">
            <input type="text" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="Ism" className="form-input" />
            <input type="text" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Familiya" className="form-input" />
            <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Telefon" className="form-input" />
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="form-input" />
            <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Manzil" className="form-input" />
            <input type="text" value={form.phone2} onChange={(e) => setForm({ ...form, phone2: e.target.value })} placeholder="Telefon 2" className="form-input" />
            <button onClick={addOrUpdate} className="form-btn">
              {editId !== null ? 'Yangilash' : 'Qo\'shish'}
            </button>
          </div>
        </div>

        <div className="students-list">
          <h2 className="list-title">Talabalar ro'yxati</h2>
          <div className="list-items">
            {students.map((s) => (
              <div key={s.id} className="list-item">
                <div>
                  <p className="student-name">{s.firstName} {s.lastName}</p>
                  <p className="student-info">{s.phone}</p>
                  <p className="student-info">{s.email}</p>
                </div>
                <div className="student-actions">
                  <button onClick={() => handleEdit(s)} className="edit-btn">✏️</button>
                  <button onClick={() => handleRemove(s.id)} className="delete-btn">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Payment() {
  return (
    <div className="page-content">
      <div className="page-search">
        <input type="text" placeholder="Search..." className="page-input" />
      </div>
      <h1 className="page-title">To'lovlar</h1>
      <div className="payment-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Payment Schedule</th>
              <th>Bill Number</th>
              <th>Amount Paid</th>
              <th>Balance amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Karthi</td>  
              <td>First</td>
              <td>00012223</td>
              <td>INR 35,000</td>
              <td>INR 55,000</td>
              <td>08-Dec, 2021</td>
            </tr>
          </tbody>   <tbody>
            <tr>
              <td>Karthi</td>
              <td>First</td>
              <td>00012223</td>
              <td>INR 35,000</td>
              <td>INR 55,000</td>
              <td>08-Dec, 2021</td>
            </tr>
          </tbody>   <tbody>
            <tr>
              <td>Karthi</td>
              <td>First</td>
              <td>00012223</td>
              <td>INR 35,000</td>
              <td>INR 55,000</td>
              <td>08-Dec, 2021</td>
            </tr>
          </tbody>  <tbody>
            <tr>
              <td>Karthi</td>
              <td>First</td>
              <td>00012223</td>
              <td>INR 35,000</td>
              <td>INR 55,000</td>
              <td>08-Dec, 2021</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
