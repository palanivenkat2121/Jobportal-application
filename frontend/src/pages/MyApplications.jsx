
import { useState, useEffect } from 'react';
import './MyApplications.css';

function MyApplications({ onLogout }) {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

    const fetchApplications = async () => {

        try {

            const token = localStorage.getItem('token');

            if (!token) {
            throw new Error('Please login to view your applications');
}

            const response = await fetch(
                'http://localhost:8080/api/application/my-applications',
                {
                    method: 'GET',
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
              throw new Error('Failed to fetch applications');
}

            const data = await response.json();

            setApplications(data);
            console.log(data);


        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }

    };

    fetchApplications();

}, [onLogout]);

    if (loading) {
    return <p>Loading applications...</p>;
}

if (error) {
    return <h2>{error}</h2>;
}


return (
    <div className="applications-container">
        <h1>My Applications</h1>

        {applications.length === 0 ? (
            <p>You haven't applied for any jobs yet.</p>
        ) : (
            applications.map((application) => (
                <div className="application-card" key={application.id}>
                    <h2>{application.jobTitle}</h2>

                    <h3>{application.companyName}</h3>

                    <p>
                        Status: <span className="application-status">
                            {application.status}
                        </span>
                    </p>

                    <p>
                        Applied At: {
                            new Date(application.appliedAt).toLocaleString()
                        }
                    </p>
                </div>
            ))
        )}
    </div>
);

}

export default MyApplications;
