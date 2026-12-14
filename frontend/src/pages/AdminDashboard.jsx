
import { useState, useEffect } from 'react';
import './AdminDashboard.css';

function AdminDashboard() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
    title: '',
    companyName: '',
    location: '',
    description: '',
    jobType: '',
    salary: '',
    experienceRequired: '',
    applicationDeadline: ''
});

const [success, setSuccess] = useState('');
const [creating, setCreating] = useState(false);
const [editingJobId, setEditingJobId] = useState(null);
const [updating, setUpdating] = useState(false);
const [deletingJobId, setDeletingJobId] = useState(null);
const [applications, setApplications] = useState([]);
const [applicationsLoading, setApplicationsLoading] = useState(false);
const [applicationsError, setApplicationsError] = useState('');
const [showApplications, setShowApplications] = useState(false);
const [statusUpdatingId, setStatusUpdatingId] = useState(null);
const [statusUpdateError, setStatusUpdateError] = useState('');
const [statusUpdateSuccess, setStatusUpdateSuccess] = useState('');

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

    const handleInputChange = (e) => {


        
    const { name, value } = e.target;

    setFormData({
        ...formData,
        [name]: value
    });

};

const handleEditJob = (job) => {
 
    setEditingJobId(job.id);
    setFormData({
        title: job.title,
        companyName: job.companyName,
        location: job.location,
        description: job.description,
        jobType: job.jobType,
        salary: job.salary,
        experienceRequired: job.experienceRequired,
        applicationDeadline: job.applicationDeadline
    });

    setSuccess('');
    setError('');

};

const handleCreateJob = async (e) => {

    e.preventDefault();

    setCreating(true);
    setSuccess('');
    setError('');

    try {

        const token = localStorage.getItem('token');
        if (!token) {
        throw new Error('Please login as ADMIN first.');
}

        const response = await fetch(
            'http://localhost:8080/api/jobs/creating',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },

                body: JSON.stringify({
                    ...formData,
                    salary: Number(formData.salary)
                })
            }
        );

        if (!response.ok) {

            const errorMessage = await response.text();

            throw new Error(
                errorMessage || 'Failed to create job'
            );

        }

        const newJob = await response.json();

        setJobs((previousJobs) => [...previousJobs, newJob]);

        setSuccess('Job created successfully!');

        setFormData({
            title: '',
            companyName: '',
            location: '',
            description: '',
            jobType: '',
            salary: '',
            experienceRequired: '',
            applicationDeadline: ''
        });

    } catch (err) {

        setError(err.message);

    } finally {

        setCreating(false);

    }

};


const handleUpdateJob = async (e) => {

    e.preventDefault();

    setUpdating(true);
    setSuccess('');
    setError('');

    try {

        const token = localStorage.getItem('token');

        if (!token) {
            throw new Error('Please login as ADMIN first.');
        }

        const response = await fetch(
            `http://localhost:8080/api/jobs/updating/${editingJobId}`,
            {
                method: 'PUT',

                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },

                body: JSON.stringify({
                    ...formData,
                    salary: Number(formData.salary)
                })
            }
        );

        if (!response.ok) {

            const errorMessage = await response.text();

            throw new Error(
                errorMessage || 'Failed to update job'
            );

        }

        const updatedJob = await response.json();

        setJobs((previousJobs) =>
            previousJobs.map((job) =>
                job.id === editingJobId ? updatedJob : job
            )
        );

        setSuccess('Job updated successfully!');

        setEditingJobId(null);

        setFormData({
            title: '',
            companyName: '',
            location: '',
            description: '',
            jobType: '',
            salary: '',
            experienceRequired: '',
            applicationDeadline: ''
        });

    } catch (err) {

        setError(err.message);

    } finally {

        setUpdating(false);

    }

};

const handleDeleteJob = async (jobId) => {

    const confirmDelete = window.confirm(
        'Are you sure you want to delete this job?'
    );

    if (!confirmDelete) {
        return;
    }

    setDeletingJobId(jobId);
    setSuccess('');
    setError('');

    try {

        const token = localStorage.getItem('token');

        if (!token) {
            throw new Error('Please login as ADMIN first.');
        }

        const response = await fetch(
            `http://localhost:8080/api/jobs/deleting/${jobId}`,
            {
                method: 'DELETE',

                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {

            const errorMessage = await response.text();

            throw new Error(
                errorMessage || 'Failed to delete job'
            );

        }

        setJobs((previousJobs) =>
            previousJobs.filter((job) => job.id !== jobId)
        );

        setSuccess('Job deleted successfully!');

        if (editingJobId === jobId) {

            setEditingJobId(null);

            setFormData({
                title: '',
                companyName: '',
                location: '',
                description: '',
                jobType: '',
                salary: '',
                experienceRequired: '',
                applicationDeadline: ''
            });

        }

    } catch (err) {

        setError(err.message);

    } finally {

        setDeletingJobId(null);

    }

};

const handleViewApplications = async () => {

    setShowApplications(true);
    setApplicationsLoading(true);
    setApplicationsError('');

    try {

        const token = localStorage.getItem('token');

        if (!token) {
            throw new Error('Please login as ADMIN first.');
        }

        const response = await fetch(
            'http://localhost:8080/api/application/all',
            {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            const errorMessage = await response.text();
            throw new Error(
                errorMessage || 'Failed to fetch applications'
            );
        }

        const data = await response.json();

        setApplications(data);

    } catch (err) {

        setApplicationsError(err.message);

    } finally {

        setApplicationsLoading(false);

    }

};


const handleStatusUpdate = async (applicationId, newStatus) => {

    setStatusUpdatingId(applicationId);
    setStatusUpdateError('');
    setStatusUpdateSuccess('');

    try {

        const token = localStorage.getItem('token');

        if (!token) {
            throw new Error('Please login as ADMIN first.');
        }

        const response = await fetch(
            `http://localhost:8080/api/application/${applicationId}/status`,
            {
                method: 'PUT',

                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },

                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        if (!response.ok) {

            const errorMessage = await response.text();

            throw new Error(
                errorMessage || 'Failed to update application status'
            );

        }

        setApplications((previousApplications) =>
            previousApplications.map((application) =>
                application.id === applicationId
                    ? { ...application, status: newStatus }
                    : application
            )
        );

        setStatusUpdateSuccess(
            `Application #${applicationId} status updated successfully!`
        );

    } catch (err) {

        setStatusUpdateError(err.message);

    } finally {

        setStatusUpdatingId(null);

    }

};



    return (
      
        <div className="admin-dashboard">

            <h1>Admin Dashboard</h1>

            <p>Welcome to the JobPortal Admin Panel.</p>


<div className="admin-create-job">

  <h2>{editingJobId ? 'Update Job' : 'Create New Job'}</h2>

    <form onSubmit={editingJobId ? handleUpdateJob : handleCreateJob}>

        <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={formData.title}
            onChange={handleInputChange}
            required
        />

        <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleInputChange}
            required
        />

        <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleInputChange}
            required
        />

        <textarea
            name="description"
            placeholder="Job Description"
            value={formData.description}
            onChange={handleInputChange}
            required
        />

        <input
            type="text"
            name="jobType"
            placeholder="Job Type (Full-Time, Part-Time, etc.)"
            value={formData.jobType}
            onChange={handleInputChange}
            required
        />

        <input
            type="number"
            name="salary"
            placeholder="Salary LPA "
            min="0"
            step="0.01"
            value={formData.salary}
            onChange={handleInputChange}
            required
        />

        <input
            type="text"
            name="experienceRequired"
            placeholder="Experience Required"
            value={formData.experienceRequired}
            onChange={handleInputChange}
            required
        />

        <label>Application Deadline</label>

        <input
            type="date"
            name="applicationDeadline"
            value={formData.applicationDeadline}
            onChange={handleInputChange}
            required
        />

        <button type="submit" disabled={creating || updating}>
    {editingJobId
        ? (updating ? 'Updating...' : 'Update Job')
        : (creating ? 'Creating...' : 'Create Job')}
         </button>

         {editingJobId && (
    <button
        type="button"
        onClick={() => {
            setEditingJobId(null);
            setFormData({
                title: '',
                companyName: '',
                location: '',
                description: '',
                jobType: '',
                salary: '',
                experienceRequired: '',
                applicationDeadline: ''
            });
            setSuccess('');
            setError('');
        }}
    >
        Cancel
    </button>
)}

    </form>

    {success && <p className="success-message">{success}</p>}
    {error && <p className="error-message">{error}</p>}

</div>



          
<div className="admin-dashboard-cards">

    {/* Total Jobs Card */}
    <div className="admin-card">
        <h2>Total Jobs</h2>

        <p>
            Currently available jobs in the portal.
        </p>

       <h1>{loading ? '...' : jobs.length}</h1>

        <p>Jobs Available</p>
    </div>

    {/* Manage Applications Card */}
    <div className="admin-card">
        <h2>Manage Applications</h2>

        <p>
            View all candidate applications and
            manage their application statuses.
        </p>

        <button onClick={handleViewApplications}>
            Manage Applications
        </button>
    </div>
            </div>


{showApplications && (
    <div className="admin-applications-section">

        <h2>All Applications</h2>
        {statusUpdateSuccess && (
           <p className="success-message">
              {statusUpdateSuccess}
               </p>
)}

          {statusUpdateError && (
                <p className="error-message">
                {statusUpdateError}
             </p>
)}

        {applicationsLoading && (
            <p>Loading applications...</p>
        )}

        {applicationsError && (
            <p className="error-message">
                {applicationsError}
            </p>
        )}

        {!applicationsLoading &&
            !applicationsError &&
            applications.length === 0 && (
                <p>No applications found.</p>
            )}

        {!applicationsLoading &&
            !applicationsError &&
            applications.length > 0 && (

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Applicant</th>
                            <th>Email</th>
                            <th>Job Title</th>
                            <th>Company</th>
                            <th>Current Status</th>
                           <th>Update Status</th>
                             <th>Resume</th>
                             <th>Applied At</th>
                        </tr>
                    </thead>

                    <tbody>
                        {applications.map((application) => (
                            <tr key={application.id}>
                                <td>{application.id}</td>
                                <td>{application.fullName}</td>
                                <td>{application.email}</td>
                                <td>{application.jobTitle}</td>
                                <td>{application.companyName}</td>
                              <td>
                          <span className={`status-badge status-${application.status.toLowerCase()}`}>
                             {application.status}
                                 </span>
                           </td>
                                <td>
    <select
        value={application.status}
        onChange={(e) =>
            handleStatusUpdate(application.id, e.target.value)
        }
        disabled={statusUpdatingId === application.id}
    >
        <option value="PENDING">PENDING</option>
        <option value="REVIEWED">REVIEWED</option>
        <option value="SHORTLISTED">SHORTLISTED</option>
        <option value="REJECTED">REJECTED</option>
        <option value="ACCEPTED">ACCEPTED</option>
    </select>

    {statusUpdatingId === application.id && (
        <span> Updating...</span>
    )}
</td>
                              <td>
    {application.hasResume ? (
        <button
            type="button"
            onClick={async () => {
                const newTab = window.open('', '_blank');

                if (!newTab) {
                    alert('Please allow pop-ups to view the resume.');
                    return;
                }

                try {
                    const token = localStorage.getItem('token');

                    if (!token) {
                        throw new Error('Please login as ADMIN first.');
                    }

                    const response = await fetch(
                        `http://localhost:8080/api/application/${application.id}/resume`,
                        {
                            method: 'GET',
                            headers: {
                                'Authorization': `Bearer ${token}`
                            }
                        }
                    );

                    if (!response.ok) {
                        throw new Error('Failed to open resume.');
                    }

                    const blob = await response.blob();
                    const resumeUrl = window.URL.createObjectURL(blob);

                    newTab.location.href = resumeUrl;

                    setTimeout(() => {
                        window.URL.revokeObjectURL(resumeUrl);
                    }, 60000);

                } catch (err) {
                    newTab.close();
                    alert(err.message);
                }
            }}
        >
            View Resume
        </button>
    ) : (
        <span>No Resume</span>
    )}
</td>

<td>
    {new Date(
        application.appliedAt
    ).toLocaleString('en-IN')}
</td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

    </div>
)}

            <div className="admin-jobs-section">

                <h2>Manage Jobs</h2>

                {loading && <p>Loading jobs...</p>}

                {error && <p className="error-message">{error}</p>}

                {!loading && !error && jobs.length === 0 && (
                    <p>No jobs available.</p>
                )}

                {!loading && !error && jobs.map((job) => (

                    <div className="admin-job-card" key={job.id}>

                        <h3>{job.title}</h3>

                        <p>Company: {job.companyName}</p>

                        <p>Location: {job.location}</p>

                        <p>Salary: {Number(job.salary).toLocaleString('en-IN')} LPA</p>

                        <p>Job Type: {job.jobType}</p>

                        <p>Experience: {job.experienceRequired}</p>

                        <p>Deadline: {job.applicationDeadline}</p>
                        <button onClick={() => handleEditJob(job)}>
                                  Edit Job
                               </button>

                               <button
                        onClick={() => handleDeleteJob(job.id)}
                      disabled={deletingJobId === job.id}
                                        >
                     {deletingJobId === job.id ? 'Deleting...' : 'Delete Job'}
                                </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default AdminDashboard;
