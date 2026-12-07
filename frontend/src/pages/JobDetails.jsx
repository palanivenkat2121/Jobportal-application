
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './JobDetails.css';

function JobDetails({ onLogout }) {

    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [applying, setApplying] = useState(false);
    const [applyMessage, setApplyMessage] = useState('');
    const [applyError, setApplyError] = useState('');

    const handleApply = async () => {

    const token = localStorage.getItem('token');

    if (!token) {
    setApplyMessage('');
    setApplyError('Please login before applying for a job.');
    return;
}

    setApplying(true);
    setApplyMessage('');
    setApplyError('');

    try {

        const response = await fetch(
            `http://localhost:8080/api/application/${id}`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

       if (response.status === 401) {
            onLogout();
             throw new Error('Your session has expired. Please login again.');
}

     if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to apply for this job');
}

        const data = await response.json();

        console.log(data);

        setApplyMessage('Application submitted successfully!');

    } catch (err) {

        setApplyError(err.message);

    } finally {

        setApplying(false);

    }

};

    // Fetch selected job from Spring Boot
    useEffect(() => {

        const fetchJob = async () => {

            try {

                const response = await fetch(
                    `http://localhost:8080/api/jobs/getting/${id}`
                );

                if (!response.ok) {
                    throw new Error('Job not found or failed to fetch');
                }

                const data = await response.json();

                setJob(data);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }
        };

        fetchJob();

    }, [id]);

    if (loading) {
        return <p>Loading job details...</p>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    if (!job) {
        return <h2>Job Not Found</h2>;
    }

    return (
        <div className="job-details-container">

            <div className="job-details-card">

                <h1>{job.title}</h1>

                <h3>{job.companyName}</h3>

                <p>Location: {job.location}</p>

                <p>
                    Salary: ₹{Number(job.salary).toLocaleString('en-IN')}
                </p>

                <p>Job Type: {job.jobType}</p>

                <p>Experience Required: {job.experienceRequired}</p>

                <p>Application Deadline: {job.applicationDeadline}</p>

                <hr />

                <h2>Job Description</h2>

                <p>{job.description}</p>

                {Array.isArray(job.skills) && job.skills.length > 0 && (
                    <>
                        <h2>Required Skills</h2>

                        <ul>
                            {job.skills.map((skill, index) => (
                                <li key={index}>{skill}</li>
                            ))}
                        </ul>
                    </>
                )}

              <button onClick={handleApply} disabled={applying}>
                    {applying ? 'Applying...' : 'Apply Now'}
                    </button>

                  {applyMessage && (
    <p className="success-message">{applyMessage}</p>
)}

{applyError && (
    <p className="error-message">{applyError}</p>
)}

            </div>

        </div>
    );
}

export default JobDetails;
