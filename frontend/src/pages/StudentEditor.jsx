import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentEditor = () => {
    const [content, setContent] = useState('');
    const [startTime] = useState(Date.now());
    const [keystrokeData, setKeystrokeData] = useState([]);
    const [pasteEvents, setPasteEvents] = useState([]);
    const [wordCount, setWordCount] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const editorRef = useRef(null);
    const navigate = useNavigate();

    // Update word count on content change
    useEffect(() => {
        const words = content.trim().split(/\s+/).filter(word => word.length > 0);
        setWordCount(words.length);
    }, [content]);

    const handleKeyDown = (e) => {
        // Basic keystroke tracking (timestamp only to save space/privacy)
        setKeystrokeData(prev => [...prev, { time: Date.now() }]);
    };

    const handlePaste = (e) => {
        // Detailed paste tracking
        const pastedText = e.clipboardData.getData('text');
        setPasteEvents(prev => [...prev, {
            timestamp: Date.now(),
            pastedText: pastedText.substring(0, 100) + (pastedText.length > 100 ? '...' : ''), // Store snippet
            length: pastedText.length
        }]);
        // Allow default paste behavior or handle custom insertion if we want strict formatting
    };

    const executeCommand = (command) => {
        document.execCommand(command, false, null);
        editorRef.current.focus();
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const endTime = Date.now();
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        };
        const durationMinutes = (endTime - startTime) / 60000;
        const wpm = durationMinutes > 0 ? Math.round(wordCount / durationMinutes) : 0;

        const submissionData = {
            content: editorRef.current.innerHTML, // Get HTML for formatting
            wordCount,
            startTime: new Date(startTime),
            endTime: new Date(endTime),
            keystrokeData, // This might be heavy, consider summarizing in production
            pasteEvents,
            typingSpeedWPM: wpm
        };

        try {
            const response = await fetch('http://localhost:5000/api/submissions', {
                method: 'POST',
                headers,
                body: JSON.stringify(submissionData),
            });

            if (response.ok) {
                alert('Work submitted successfully!');
                navigate('/');
            } else {
                const data = await response.json();
                alert(`Failed to submit work: ${data.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Error submitting work.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '900px' }}>
            <header className="flex justify-between items-center mb-4">
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Writing Session</h2>
                <div style={{ color: 'var(--color-text-secondary)' }}>
                    Words: <span style={{ color: 'var(--color-text-primary)' }}>{wordCount}</span>
                </div>
            </header>

            <div className="card" style={{ padding: 0, overflow: 'hidden', minHeight: '600px', display: 'flex', flexDirection: 'column' }}>
                {/* Toolbar */}
                <div style={{ padding: '1rem', borderBottom: 'var(--glass-border)', background: 'rgba(0,0,0,0.2)' }} className="flex gap-4">
                    <button onClick={() => executeCommand('bold')} className="btn" style={{ background: 'transparent', color: 'white', border: '1px solid var(--color-text-secondary)', padding: '0.5rem 1rem' }}>
                        <strong>B</strong>
                    </button>
                    <button onClick={() => executeCommand('underline')} className="btn" style={{ background: 'transparent', color: 'white', border: '1px solid var(--color-text-secondary)', padding: '0.5rem 1rem' }}>
                        <u>U</u>
                    </button>
                </div>

                {/* Editor Area */}
                <div
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    className="editor-content"
                    style={{
                        flex: 1,
                        padding: '2rem',
                        outline: 'none',
                        fontSize: '1.1rem',
                        lineHeight: '1.7',
                        color: 'var(--color-text-primary)'
                    }}
                    onInput={(e) => setContent(e.currentTarget.innerText)}
                    onKeyDown={handleKeyDown}
                    onPaste={handlePaste}
                />
            </div>

            <div className="flex justify-between items-center mt-4">
                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                    Focus mode active. No distractions.
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="btn btn-primary"
                    style={{ fontSize: '1.1rem', padding: '1rem 3rem' }}
                >
                    {isSubmitting ? 'Submitting...' : 'Complete & Submit'}
                </button>
            </div>
        </div>
    );
};

export default StudentEditor;
