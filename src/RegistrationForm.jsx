import React, { useState } from 'react';

function RegistrationForm() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [course, setCourse] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        <div className="error-messages">
            {Object.values(newErrors).map((error, index) => (
                <p key={index} className="error">
                    {error}
                </p>
            ))}
        </div>
        if (!firstName) newErrors.firstName = 'First Name is required';
        if (!lastName) newErrors.lastName = 'Last Name is required';
        if (!email) newErrors.email = 'Email is required';
        if (!age || isNaN(age) || age < 18) newErrors.age = 'Valid Age is required';
        // validate age to be a number and at least 18
        if (age && (isNaN(age) || age < 18)) {
            newErrors.age = 'Age must be a number and at least 18';
        }
        if (!course) newErrors.course = 'Course selection is required';

        if (Object.keys(newErrors).length === 0) {
            setErrors({});
            setIsSubmitted(true);
            console.log({ firstName, lastName, email, age, course });
        } else {
            setErrors(newErrors);
            setIsSubmitted(false);
        }
    };
    // Clear the form after successful submission
    React.useEffect(() => {
        if (isSubmitted) {
            setFirstName('');
            setLastName('');
            setEmail('');
            setAge('');
            setCourse('');
        }
    }, [isSubmitted]);

    return (
        <form onSubmit={handleSubmit}>
            <h2>Course Registration System</h2>
            {isSubmitted && Object.keys(errors).length === 0 && (
                <>
                    <p className="success-message">Registration Successful!</p>
                </>
            )}
            {Object.keys(errors).length > 0 && (
                    <div className="error-messages">
                        {Object.values(errors).map((error, index) => (
                            <p key={index} className="error">
                                {error}
                            </p>
                        ))}
                    </div>
                )}
                <div className="form-group">
                <div>
                    <label>First Name:</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </div>
                <div>
                    <label>Last Name:</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </div>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label>Age:</label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                    />
                </div>
                <div>
                    <label>Course:</label>
                    <select value={course} onChange={(e) => setCourse(e.target.value)}>
                        <option value="">Select a course</option>
                        <option value="statistics">Statistics</option>
                        <option value="computer science">Computer Science</option>
                        <option value="history">History</option>
                        <option value="estate management">Estate Management</option>
                        <option value="music">Music</option>
                    </select>
                </div>
                </div>
                <button type="submit">Register</button>
            </form>
        );
    };

    export default RegistrationForm;