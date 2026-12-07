
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Home.css';

function Home() {

    const navigate = useNavigate();

const [searchTitle, setSearchTitle] = useState('');
const [searchLocation, setSearchLocation] = useState('');
   const [featuredJobs, setFeaturedJobs] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

useEffect(() => {

    fetch('http://localhost:8080/api/jobs/getting')
        .then((response) => {

            if (!response.ok) {
                throw new Error('Failed to fetch jobs');
            }

            return response.json();

        })
        .then((data) => {
            setFeaturedJobs(data.slice(0, 3));
            setLoading(false);
        })
        .catch((error) => {
            setError(error.message);
            setLoading(false);
        });

}, []);

    return (
        <div className="home-container">

            <section className="hero-section">
                <span className="hero-tag">YOUR CAREER STARTS HERE</span>

                <h1>
                    Find Your <span>Dream Job</span> Today
                </h1>

                <p>
                    Discover exciting career opportunities and take
                    the next step in your professional journey.
                </p>

                <div className="search-container">
                    <input type="text"
                     placeholder="Job title or keyword"
                     value={searchTitle}
                     onChange={(e) => setSearchTitle(e.target.value)}
                     />

                    <input
                     type="text"
                     placeholder="Location"
                     value={searchLocation}
                     onChange={(e) => setSearchLocation(e.target.value)}
                    />

                   <button
                   className="hero-search-button"
                   onClick={() => {
                   navigate(
                    `/jobs?title=${encodeURIComponent(searchTitle)}&location=${encodeURIComponent(searchLocation)}`
                   );
                  }}
                      >
                 Search Jobs
                </button>
                </div>

                <div className="hero-stats">
                    <div>
                        <h3>100+</h3>
                        <p>Job Opportunities</p>
                    </div>
                    <div>
                        <h3>50+</h3>
                        <p>Companies</p>
                    </div>
                    <div>
                        <h3>25+</h3>
                        <p>Career Categories</p>
                    </div>
                </div>
            </section>

            <section className="featured-jobs">
                <div className="featured-heading">
                    <div>
                        <span>CAREER OPPORTUNITIES</span>
                        <h2>Featured Jobs</h2>
                        <p>Explore opportunities that match your skills.</p>
                    </div>

                    <Link to="/jobs">View All Jobs →</Link>
                </div>

              {loading && <p>Loading featured jobs...</p>}

{error && <p className="error-message">{error}</p>}

{!loading && !error && featuredJobs.length === 0 && (
    <p>No featured jobs available.</p>
)}

<div className="job-list">

    {featuredJobs.map((job) => (

        <div className="job-card" key={job.id}>

            <span className="job-type">{job.jobType}</span>

            <h3>{job.title}</h3>

            <p className="job-company">{job.companyName}</p>

            <div className="job-info">
                <p>{job.location}</p>
                <p>₹{job.salary} / year</p>
            </div>

            <Link
                to={`/job-details/${job.id}`}
                className="job-details-button"
            >
                View Details
            </Link>

        </div>

    ))}

</div>
            </section>

        </div>
    );
}

export default Home;
