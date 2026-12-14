
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './Jobs.css';

function Jobs() {

    const [searchParams] = useSearchParams();

    const [searchTitle, setSearchTitle] = useState('');
    const [searchLocation, setSearchLocation] = useState('');

    const [appliedTitle, setAppliedTitle] = useState('');
    const [appliedLocation, setAppliedLocation] = useState('');

    // Store jobs received from the backend
    const [jobs, setJobs] = useState([]);

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Read search values from URL
    useEffect(() => {

        const title = searchParams.get('title') || '';
        const location = searchParams.get('location') || '';

        setSearchTitle(title);
        setSearchLocation(location);

        setAppliedTitle(title);
        setAppliedLocation(location);

    }, [searchParams]);

    // Fetch jobs from Spring Boot backend
    useEffect(() => {

        const fetchJobs = async () => {

            try {

                const response = await fetch(
                    'http://localhost:8080/api/jobs/getting'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch jobs');
                }

                const data = await response.json();

                setJobs(data);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }
        };

        fetchJobs();

    }, []);

    // Filter jobs using title and location
    const filteredJobs = jobs.filter((job) => {

        return (
            job.title.toLowerCase().includes(appliedTitle.toLowerCase()) &&
            job.location.toLowerCase().includes(appliedLocation.toLowerCase())
        );

    });

    return (

        <div className="jobs-container">

            <h1>Find Available Jobs</h1>

            <div className="jobs-search">

                <input
                    type="text"
                    placeholder="Search job title"
                    value={searchTitle}
                    onChange={(e) => setSearchTitle(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter location"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                />

                <button
                    onClick={() => {
                        setAppliedTitle(searchTitle);
                        setAppliedLocation(searchLocation);
                    }}
                >
                    Search
                </button>

            </div>

            <div className="jobs-list">

                {loading && <p>Loading jobs...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && filteredJobs.length === 0 && (
                    <p>No jobs found.</p>
                )}

                {!loading && !error && filteredJobs.map((job) => (

                    <div className="jobs-card" key={job.id}>

                        <h2>{job.title}</h2>

                        <p>{job.companyName}</p>

                        <p>Location: {job.location}</p>

                        <p>
                            Salary: {Number(job.salary).toLocaleString('en-IN')} LPA
                        </p>

                        <p>Job Type: {job.jobType}</p>

                        <Link to={`/job-details/${job.id}`}>
                            View Details
                        </Link>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Jobs;