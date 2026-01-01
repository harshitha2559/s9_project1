import React from 'react'

function Master() {
  return (
    <div>
      <form>
      <label>Full Name</label><br/>
      <input type="text" placeholder="Enter your name" required/><br/>

      <label>Email</label><br/>
      <input type="email" placeholder="Enter your email" required/><br/>

      <label>Password</label><br/>
      <input type="password" placeholder="Enter password" required/><br/>

      <label>Gender</label><br/>
      <input type="radio" name="gender"/> Male
      <input type="radio" name="gender"/> Female<br/>

      <label>Course</label><br/>
      <select>
        <option>CSE</option>
        <option>ECE</option>
        <option>EEE</option>
      </select>

      <br/><br/>
      <button type="submit">Register</button>
    </form>
    </div>
  )
}

export default Master
