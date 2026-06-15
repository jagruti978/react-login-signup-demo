import React from 'react'
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
     const navigate = useNavigate();
  return (
    <div className='container'>
      <div className='form'>
        <h1> Welcome to user UserDashboard</h1>
        <button onClick= {() => navigate("/")}>Logout</button>
      </div>
    </div>
  )
}
