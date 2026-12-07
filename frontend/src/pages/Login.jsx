import './Login.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Login({ onLogin }) {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    
const handleLogin = async (e) => {

    e.preventDefault();
    setError('');

    try {

        const response = await fetch(
            'http://localhost:8080/api/auth/login',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        if (!response.ok) {
            throw new Error('Invalid email or password');
        }

        const data = await response.json();

        // Store JWT token
        localStorage.setItem('token', data.token);

        // Store user role
        localStorage.setItem('role', data.role);

        // Store logged-in user's email
        localStorage.setItem('userEmail', data.email);

        // Pass role to App.jsx
        onLogin(data.role);

        navigate('/');

    } catch (err) {

        setError(err.message);

    }
};


    return (
        <div className="login-container">

            <div className="login-card">

                <h1>Welcome Back</h1>

                <p>Login to your JobPortal account</p>

                <form onSubmit={handleLogin}>

                    <div className="login-input">
                  <label>Email Address</label>
                       <input
                           type="email"
                           placeholder="Enter your email"
                           value={email}
                           onChange={(e) => setEmail(e.target.value)}
                           required
                            />
                         </div>

                         <div className="login-input">
                          <label>Password</label>
                            <input
                             type="password"
                             placeholder="Enter your password"
                             value={password}
                          onChange={(e) => setPassword(e.target.value)}
                            required
                              />
                             </div>
                      {error && <p className="error-message">{error}</p>}
                      
                    <button type="submit">
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;