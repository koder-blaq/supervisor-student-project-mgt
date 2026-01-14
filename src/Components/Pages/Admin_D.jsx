import { useEffect, useState } from 'react';

const AdminDashboard = () => {
  const [supervisors, setSupervisors] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/supervisors.json').then(res => res.json()),
      fetch('/students.json').then(res => res.json()),
    ])
      .then(([supData, stuData]) => {
        setSupervisors(supData.supervisors);
        setStudents(stuData.students);
        setLoading(false);
      })
      .catch(() => {
        alert('Failed to load data');
        setLoading(false);
      });
  }, []);

  const assignLogin = (id) => {
    const username = prompt('Enter username:');
    const password = prompt('Enter password:');
    if (!username || !password) return alert('Both fields are required');

    const updated = supervisors.map(s =>
      s.id === id ? { ...s, username, password, isActive: true } : s
    );
    setSupervisors(updated);
    alert('Login assigned');
  };

  const deactivateSupervisor = (id) => {
    const updated = supervisors.map(s =>
      s.id === id ? { ...s, isActive: false, username: '', password: '' } : s
    );
    setSupervisors(updated);
    alert('Supervisor deactivated');
  };

  const handleAssignStudent = (studentId, supervisorId) => {
    const updatedStudents = students.map(s =>
      s.id === studentId ? { ...s, supervisorId } : s
    );
    setStudents(updatedStudents);
    alert('Student assigned to supervisor');
  };

  const filteredSupervisors = supervisors.filter(sup =>
    sup.fullName.toLowerCase().includes(search.toLowerCase()) ||
    sup.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem('admin');
    window.location.href = '/admin-login';
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="admin-dashboard">
      <nav className="top-nav">
        <h2>Admin Dashboard</h2>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </nav>

      <div className="dashboard-body">
        <input
          type="text"
          placeholder="Search supervisors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <h3>Supervisor Accounts</h3>
        <table className="supervisor-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Username</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSupervisors.map((sup) => (
              <tr key={sup.id}>
                <td>{sup.fullName}</td>
                <td>{sup.email}</td>
                <td>
                  {sup.isActive
                    ? <span className="status active">Active</span>
                    : <span className="status inactive">Inactive</span>}
                </td>
                <td>{sup.username || '-'}</td>
                <td>
                  {!sup.isActive ? (
                    <button onClick={() => assignLogin(sup.id)}>Assign Login</button>
                  ) : (
                    <>
                      <button disabled>Assigned</button>
                      <button
                        onClick={() => deactivateSupervisor(sup.id)}
                        style={{ backgroundColor: '#c53030', marginLeft: '8px' }}
                      >
                        Deactivate
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 style={{ marginTop: '40px' }}>Assign Students to Supervisors</h3>
        <table className="supervisor-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Matric No</th>
              <th>Assigned Supervisor</th>
              <th>Assign</th>
            </tr>
          </thead>
          <tbody>
            {students.map((stu) => (
              <tr key={stu.id}>
                <td>{stu.fullName}</td>
                <td>{stu.matric}</td>
                <td>
                  {stu.supervisorId
                    ? supervisors.find(s => s.id === stu.supervisorId)?.fullName
                    : 'None'}
                </td>
                <td>
                  <select
                    onChange={(e) => handleAssignStudent(stu.id, e.target.value)}
                    value={stu.supervisorId || ''}
                  >
                    <option value="">-- Select Supervisor --</option>
                    {supervisors.map((sup) => (
                      <option key={sup.id} value={sup.id}>
                        {sup.fullName}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
