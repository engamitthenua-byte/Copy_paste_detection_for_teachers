import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const TeacherDashboard = () => {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:5000/api/submissions', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => {
                if (res.status === 401 || res.status === 403) {
                    navigate('/login');
                    throw new Error('Unauthorized');
                }
                return res.json();
            })
            .then(data => {
                setSubmissions(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [navigate]);

    if (loading) return <div className="container mt-4">Loading...</div>;

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Teacher Dashboard</h2>

            <div className="flex flex-col gap-4">
                {submissions.length === 0 ? (
                    <p>No submissions yet.</p>
                ) : (
                    submissions.map(sub => (
                        <Link to={`/teacher/submission/${sub._id}`} key={sub._id} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div className="card flex justify-between items-center" style={{ transition: 'transform 0.2s' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{sub.studentId || 'Anonymous Student'}</h3>
                                    <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                                        {new Date(sub.createdAt).toLocaleString()} | {sub.wordCount} words
                                    </div>
                                </div>
                                <div className="flex gap-4 items-center">
                                    <div className="text-center">
                                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-accent)' }}>{sub.typingSpeedWPM}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>WPM</div>
                                    </div>
                                    <div className="text-center">
                                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: sub.pasteEvents.length > 0 ? 'var(--color-warning)' : 'var(--color-success)' }}>
                                            {sub.pasteEvents.length}
                                        </div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Pastes</div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default TeacherDashboard;
