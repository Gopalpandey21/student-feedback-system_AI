import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';

const DesignateFeedbackFacultyPage = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [selectedFacultyId, setSelectedFacultyId] = useState(''); // MongoDB _id
  const [currentDesignatedFaculty, setCurrentDesignatedFaculty] = useState(null); // Populated faculty object
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      // Fetch all faculty
      const { data: facultyRes } = await axios.get('/api/admin/faculty'); // Use your admin route to get all faculty
      setFacultyList(facultyRes);

      // Fetch currently designated faculty
      const { data: currentFacultyRes } = await axios.get('/api/admin/current-feedback-faculty');
      setCurrentDesignatedFaculty(currentFacultyRes);
      if (currentFacultyRes) {
        setSelectedFacultyId(currentFacultyRes._id);
      } else if (facultyRes.length > 0) {
        setSelectedFacultyId(facultyRes[0]._id); // Pre-select first available if none designated
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load faculty or current designated faculty.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      if (!selectedFacultyId) {
        setError('Please select a faculty member.');
        return;
      }
      const { data } = await axios.put('/api/admin/current-feedback-faculty', { facultyId: selectedFacultyId });
      setMessage(data.message);
      setCurrentDesignatedFaculty({ _id: data.facultyId, name: data.currentFeedbackFaculty }); // Update locally
    } catch (err) {
      console.error('Error setting designated faculty:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || 'Failed to set designated faculty.');
    }
  };

  if (loading) return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <main style={{ padding: '20px', flex: 1 }}>
        <p>Loading...</p>
      </main>
    </div>
  );
  if (error) return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <main style={{ padding: '20px', flex: 1 }}>
        <p style={{ color: 'red' }}>{error}</p>
      </main>
    </div>
  );

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <main style={{ padding: '20px', flex: 1 }}>
        <h2>Designate Faculty for Student Feedback</h2>
        
        {currentDesignatedFaculty ? (
          <p>Currently designated: <strong>{currentDesignatedFaculty.name}</strong></p>
        ) : (
          <p>No faculty currently designated for feedback.</p>
        )}

        <form onSubmit={handleSubmit} style={{ marginTop: '20px', maxWidth: '400px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="facultySelect">Select Faculty:</label>
            <select
              id="facultySelect"
              value={selectedFacultyId}
              onChange={(e) => setSelectedFacultyId(e.target.value)}
              required
              style={{ width: '100%', padding: '8px' }}
            >
              <option value="">-- Choose Faculty --</option>
              {facultyList.map((faculty) => (
                <option key={faculty._id} value={faculty._id}>
                  {faculty.name} ({faculty.department})
                </option>
              ))}
            </select>
          </div>
          {message && <p style={{ color: 'green' }}>{message}</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Set Designated Faculty
          </button>
        </form>
      </main>
    </div>
  );
};

export default DesignateFeedbackFacultyPage;