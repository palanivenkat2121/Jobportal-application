
import { useState, useEffect } from 'react';
import './Profile.css';

function Profile({ onLogout }) {

    const [profile, setProfile] = useState(null);
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Resume states
    const [resumeFile, setResumeFile] = useState(null);
    const [resumeMessage, setResumeMessage] = useState('');
    const [resumeError, setResumeError] = useState('');
    const [resumeUrl, setResumeUrl] = useState('');

    // Update profile
    const handleUpdateProfile = async (e) => {

        e.preventDefault();

        setMessage('');
        setError('');

        try {

            const token = localStorage.getItem('token');

            if (!token) {
                throw new Error('Please login to update your profile');
            }

            const response = await fetch(
                'http://localhost:8080/api/profile/me',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        fullName: fullName
                    })
                }
            );

            if (response.status === 401) {
                onLogout();
                throw new Error('Your session has expired. Please login again.');
            }

            if (!response.ok) {
                throw new Error('Failed to update profile');
            }

            const data = await response.json();

            setProfile(data);
            setFullName(data.fullName);
            setMessage('Profile updated successfully!');

        } catch (err) {
            setError(err.message);
        }
    };

    // Fetch profile
    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const token = localStorage.getItem('token');

                if (!token) {
                    throw new Error('Please login to view your profile');
                }

                const response = await fetch(
                    'http://localhost:8080/api/profile/me',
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
                    throw new Error('Failed to fetch profile');
                }

                const data = await response.json();

                setProfile(data);
                setFullName(data.fullName);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, [onLogout]);

    // Select resume
    const handleResumeChange = (e) => {

        setResumeFile(e.target.files[0] || null);
        setResumeMessage('');
        setResumeError('');
    };

    // Upload resume
    const handleResumeUpload = async (e) => {

        e.preventDefault();

        // Store the form reference before the asynchronous operation
        const form = e.currentTarget;

        setResumeMessage('');
        setResumeError('');

        if (!resumeFile) {
            setResumeError('Please select a PDF resume.');
            return;
        }

        if (resumeFile.type !== 'application/pdf') {
            setResumeError('Only PDF files are allowed.');
            return;
        }

        if (resumeFile.size > 5 * 1024 * 1024) {
            setResumeError('Resume size must not exceed 5 MB.');
            return;
        }

        try {

            const token = localStorage.getItem('token');

            if (!token) {
                throw new Error('Please login to upload your resume.');
            }

            const formData = new FormData();

            formData.append('file', resumeFile);

            const response = await fetch(
                'http://localhost:8080/api/profile/resume',
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    body: formData
                }
            );

            if (response.status === 401) {
                onLogout();
                throw new Error('Your session has expired. Please login again.');
            }

            if (!response.ok) {
            const errorText = await response.text();
            throw new Error(
                errorText || 'Resume upload failed. File size must not exceed 5 MB.'
          );
        }

            setResumeMessage('Resume uploaded successfully!');
            setResumeFile(null);
            setResumeUrl('');

            // Reset the file input after successful upload
            form.reset();

        } catch (err) {
            setResumeError(err.message);
        }
    };

    // View uploaded resume
    const handleViewResume = async () => {

        setResumeError('');
        setResumeMessage('');

        try {

            const token = localStorage.getItem('token');

            if (!token) {
                throw new Error('Please login to view your resume.');
            }

            const response = await fetch(
                'http://localhost:8080/api/profile/resume',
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
                throw new Error('Unable to view resume. Please upload one first.');
            }

            const blob = await response.blob();

            const url = URL.createObjectURL(blob);

            setResumeUrl(url);
            setResumeMessage('Resume is ready to view.');

        } catch (err) {
            setResumeError(err.message);
        }
    };

    // Clean up generated PDF URL
    useEffect(() => {
        return () => {
            if (resumeUrl) {
                URL.revokeObjectURL(resumeUrl);
            }
        };
    }, [resumeUrl]);

    if (loading) {
        return <p>Loading profile...</p>;
    }

    if (!profile) {
        return <p>{error || 'Unable to load profile information.'}</p>;
    }

    return (
        <div className="profile-container">

            <div className="profile-card">

                <h2 className="profile-title">
                    Profile Information
                </h2>

                <p className="profile-email">
                    Email: {profile.email}
                </p>

                {/* Profile update section */}
                <form
                    className="profile-form"
                    onSubmit={handleUpdateProfile}
                >

                    <label className="profile-label">
                        Full Name:
                    </label>

                    <input
                        className="profile-input"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />

                    <button
                        className="profile-button"
                        type="submit"
                    >
                        Update Profile
                    </button>

                </form>

                {message && (
                    <p className="success-message">{message}</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <hr />

                {/* Resume upload section */}
                <h3>My Resume</h3>

                <form
                    className="profile-form"
                    onSubmit={handleResumeUpload}
                >

                    <label className="profile-label">
                        Upload Resume (PDF, maximum 5 MB):
                    </label>

                    <input
                        className="profile-input"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleResumeChange}
                    />

                    <button
                        className="profile-button"
                        type="submit"
                    >
                        Upload Resume
                    </button>

                </form>

                <button
                    className="profile-button"
                    type="button"
                    onClick={handleViewResume}
                >
                    View Resume
                </button>

                {resumeUrl && (
                    <p>
                        <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open Uploaded Resume
                        </a>
                    </p>
                )}

                {resumeMessage && (
                    <p className="success-message">
                        {resumeMessage}
                    </p>
                )}

                {resumeError && (
                    <p className="error-message">
                        {resumeError}
                    </p>
                )}

            </div>

        </div>
    );
}

export default Profile;
