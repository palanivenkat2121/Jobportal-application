
import './InterviewTracker.css';
import { useState, useEffect } from 'react';

function InterviewTracker() {

    // Get the logged-in user's email
    const userEmail = localStorage.getItem('userEmail');

    // Create a separate storage key for each user
    const storageKey = `interviewRounds_${userEmail}`;

    const [interviewRounds, setInterviewRounds] = useState(() => {

        const savedRounds = localStorage.getItem(storageKey);

        if (savedRounds) {
            return JSON.parse(savedRounds);
        }

        return [
            { id: 1, name: 'Resume Screening', status: 'Completed' },
            { id: 2, name: 'Aptitude Test', status: 'Pending' },
            { id: 3, name: 'Technical Interview - Round 1', status: 'Pending' },
            { id: 4, name: 'Technical Interview - Round 2', status: 'Pending' },
            { id: 5, name: 'HR Interview', status: 'Pending' },
            { id: 6, name: 'Final Selection', status: 'Pending' }
        ];

    });

    // Save interview rounds for the current user
    useEffect(() => {

        localStorage.setItem(
            storageKey,
            JSON.stringify(interviewRounds)
        );

    }, [interviewRounds, storageKey]);

    // Update interview status
    const handleStatusChange = (id, newStatus) => {

        setInterviewRounds((previousRounds) =>
            previousRounds.map((round) =>
                round.id === id
                    ? { ...round, status: newStatus }
                    : round
            )
        );

    };

    return (
        <div className="interview-container">

            <h2 className="interview-title">Interview Tracker</h2>

            <p className="interview-subtitle">
                Track your recruitment progress and interview stages.
            </p>

            <div className="interview-grid">

                {interviewRounds.map((round) => (

                    <div className="interview-card" key={round.id}>

                        <h3>{round.name}</h3>

                        <p className="interview-status"> Status:
                            <span className={`status-badge status-${round.status.toLowerCase()}`}>
                                {round.status}
                            </span>
                        </p>

                        <select value={round.status}
                            onChange={(e) =>
                                handleStatusChange(round.id, e.target.value)
                            }
                        >
                            <option value="Pending">Pending</option>
                            <option value="Scheduled">Scheduled</option>
                            <option value="Completed">Completed</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default InterviewTracker;
