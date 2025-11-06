import { useState } from 'react'
import React from 'react'
import './App.css'

const App = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [enrollmentNumber, setEnrollmentNumber] = useState('')
  const [gender, setGender] = useState('')
  const [skills, setSkills] = useState('')
  const [country, setCountry] = useState('')


  const handleCountryChange = (e) => {
    setCountry(e.target.value)
  }

  return (
    <>
      <div className='form'>
        <form>
          <label>
            Name : <input
              onChange={(e) => { setName(e.target.value) }}
              id='name'
              type="text"
              placeholder="Username"
              value={name}
            />
          </label>
          <br />
          <label>
            Email : <input
              onChange={(e) => { setEmail(e.target.value) }}
              id='email'
              type="email"
              placeholder="Email"
              value={email}
            />
          </label>
          <br />
          <label>
            Enrollment number :{" "}
            <input
              onChange={(e) => { if (e.target.value.length <= 10) { setEnrollmentNumber(e.target.value) } }}
              id='enrollnum'
              type="text"
              placeholder="Enrollment number"
              value={enrollmentNumber}
            />
          </label>
          <br />
          <label>
            Gender :
            <input
              onChange={(e) => { setGender(e.target.value) }}
              type="radio"
              name="gender"
              value="Male"
            /> Male
            <input
              onChange={(e) => { setGender(e.target.value) }}

              type="radio"
              name="gender"
              value="Female"
            /> Female
            <input
              onChange={(e) => { setGender(e.target.value) }}

              type="radio"
              name="gender"
              value="Other"
            /> Other
          </label>
          <br />
          <label>
            Skill :
            <input
              onChange={(e) => { setSkills(e.target.value) }}
              type="radio"
              name="skill"
              value="JavaScript"
            /> JavaScript
            <input
              onChange={(e) => { setSkills(e.target.value) }}

              type="radio"
              name="skill"
              value="Python"
            /> Python
            <input

              onChange={(e) => { setSkills(e.target.value) }}
              type="radio"
              name="skill"
              value="Java"
            /> Java
            <input
              onChange={(e) => { setSkills(e.target.value) }}

              type="radio"
              name="skill"
              value="C++"
            /> C++
          </label>
          <br />
          <label>
            Country :
            <select onChange={handleCountryChange} value={country}>
              <option value="">Select Country</option>
              <option value="USA">USA</option>
              <option value="India">India</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
            </select>
          </label>
        </form>
      </div>
      <div className='displaycard'>
        <h2>Display Card</h2>
        <p>Name : {name || '-'} </p>
        <p>Email : {email || '-'} </p>
        <p>Enrollment number : {enrollmentNumber || '-'} </p>
        <p>Gender : {gender || '-'} </p>
        <p>Skills : {skills || '-'} </p>
        <p>Country : {country || '-'} </p>
      </div>
    </>
  )
}

export default App