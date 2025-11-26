import React from 'react';

function UserProfile(props) {
  // Fix: Destructure user from props to access it correctly
  const { user } = props;

  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      {/* Fix: Ensure user exists before accessing properties */}
      {user ? (
        <div className="profile-details">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ) : (
        <p className="no-data">No user data available.</p>
      )}
    </div>
  );
}

function App() {
  const user = {
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com"
  };

  return (
    <div className="app-container">
      <h1 className="main-title">Welcome</h1>
      {/* Fix: Pass the user object as a prop to UserProfile */}
      <UserProfile user={user} />
    </div>
  );
}

export default App;
