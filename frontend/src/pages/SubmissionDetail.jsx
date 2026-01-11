import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const SubmissionDetail = () => {
    const { id } = useParams();
    const [submission, setSubmission] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch(`http://localhost:5000/api/submissions/${id}`, {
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
            .then(data => setSubmission(data))
            .catch(err => console.error(err));
    }, [id, navigate]);

    if (!submission) return <div className="container mt-4">Loading...</div>;

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <Link to="/teacher" className="btn mb-4" style={{ background: 'var(--color-bg-secondary)', color: 'white' }}>← Back to Dashboard</Link>

            <div className="card mb-4">
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Detailed Analysis</h2>
                <div className="flex justify-between" style={{ flexWrap: 'wrap', gap: '2rem' }}>
                    <div>
                        <div style={{ color: 'var(--color-text-secondary)' }}>Word Count</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{submission.wordCount}</div>
                    </div>
                    <div>
                        <div style={{ color: 'var(--color-text-secondary)' }}>Typing Speed</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{submission.typingSpeedWPM} WPM</div>
                    </div>
                    <div>
                        <div style={{ color: 'var(--color-text-secondary)' }}>Paste Events</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: submission.pasteEvents.length > 0 ? 'var(--color-warning)' : 'var(--color-success)' }}>
                            {submission.pasteEvents.length}
                        </div>
                    </div>
                </div>
            </div>

            <div className="card mb-4">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Paste Logs</h3>
                {submission.pasteEvents.length === 0 ? (
                    <p style={{ color: 'var(--color-success)' }}>No paste events detected.</p>
                ) : (
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        {submission.pasteEvents.map((event, index) => (
                            <li key={index} style={{ marginBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--color-text-secondary)' }}>{new Date(event.timestamp).toLocaleTimeString()}</span> -
                                Pasted <strong>{event.length}</strong> characters:
                                <em style={{ color: 'var(--color-warning)' }}> "{event.pastedText}"</em>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="card">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Submission Content</h3>
                <div
                    dangerouslySetInnerHTML={{ __html: submission.content }}
                    style={{ lineHeight: '1.8', fontSize: '1.1rem', whiteSpace: 'pre-wrap' }}
                />
            </div>
        </div>
    );
};

export default SubmissionDetail;
