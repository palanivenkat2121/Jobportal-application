
import { useState, useEffect } from 'react';
import './Profile.css';


function Profile({ onLogout }) {

    const [profile, setProfile] = useState(null);
    const [fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');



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

          console.log("Profile data:", data);
         setProfile(data);
        setFullName(data.fullName);
        setMessage('Profile updated successfully!');

    } catch (err) {

        setError(err.message);

    }

};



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

            <form className="profile-form" onSubmit={handleUpdateProfile}>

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

                <button className="profile-button" type="submit">
                    Update Profile
                </button>

            </form>

            {message && (
                <p className="success-message">{message}</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

        </div>

    </div>
);
}

export default Profile;
