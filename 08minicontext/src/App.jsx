import React from 'react';
import UserContextProvider from '../context/UserContext';
import Login from './components/Login';

function App() {
  return (
    <UserContextProvider>
      <h1>Sachin Dnyaneshwar Khairnar</h1>
      <Login />
      <Profile />   {/* Use the Profile component */}
    </UserContextProvider>
  );
}

export default App;
