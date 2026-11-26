import { useState } from "react";
import { ageGroups, classes, musicGenres } from "../data";


const initialForm = {
  name: "", email: "", phone: "", ageGroup: "", course: "Guitar",
  genre: "Bollywood", mode: "Online", timing: "Morning", message: ""
};

export default function Join() {
  const [data, setData] = useState(initialForm);
  const [success, setSuccess] = useState(false);
  const change = e => {
    setData({ ...data, [e.target.name]: e.target.value });
    setSuccess(false);
  };
  const submit = e => {
    e.preventDefault();
    console.log("Meeticulous registration:", data);
    setSuccess(true);
    setData(initialForm);
  };

  return <section className="page-top section-space join-section">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-9 col-xl-8">
          <div className="form-card">
            <div className="text-center mb-4">
              <p className="eyebrow">YOUR MUSICAL JOURNEY STARTS HERE</p>
              <h1 className="section-title">Join a Music Class</h1>
              <p className="section-copy">Tell us a little about yourself and the music you love.</p>
            </div>
            {success && <div className="alert alert-success" role="status">
              Thank you! Your demo registration was submitted successfully.
            </div>}
            <form onSubmit={submit}>
              <h2 className="form-section-title">Personal details</h2>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="name">Full Name</label>
                  <input id="name" name="name" className="form-control" value={data.name} onChange={change} placeholder="Enter your full name" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" className="form-control" value={data.email} onChange={change} placeholder="name@example.com" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input id="phone" name="phone" type="tel" pattern="[0-9+() -]{7,20}" className="form-control" value={data.phone} onChange={change} placeholder="Enter phone number" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="ageGroup">Age Group</label>
                  <select id="ageGroup" name="ageGroup" className="form-select" value={data.ageGroup} onChange={change} required>
                    <option value="">Select your age group</option>
                    {ageGroups.map(group => <option key={group}>{group}</option>)}
                  </select>
                </div>
              </div>

              <h2 className="form-section-title mt-4">Your music preferences</h2>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="course">Which class would you like?</label>
                  <select id="course" name="course" className="form-select" value={data.course} onChange={change}>
                    {classes.map(item => <option key={item.title}>{item.title}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="genre">Favourite music type / genre</label>
                  <select id="genre" name="genre" className="form-select" value={data.genre} onChange={change}>
                    {musicGenres.map(genre => <option key={genre}>{genre}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="mode">Class Mode</label>
                  <select id="mode" name="mode" className="form-select" value={data.mode} onChange={change}>
                    <option>Online</option><option>Offline</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="timing">Preferred Timing</label>
                  <select id="timing" name="timing" className="form-select" value={data.timing} onChange={change}>
                    <option>Morning</option><option>Afternoon</option><option>Evening</option>
                  </select>
                  
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="message">Anything you would like your instructor to know? (Optional)</label>
                  <textarea id="message" name="message" rows="3" className="form-control" value={data.message} onChange={change} placeholder="Your experience level, goals or favourite songs..." />
                </div>
                <div className="col-12">
                  <button className="btn btn-purple btn-lg w-100" type="submit">Submit Registration <i className="bi bi-arrow-right ms-2"/></button>
                </div>
              </div>
            </form>
            <p className="form-note">Demo form: submissions are shown in the browser console, not saved to a database.</p>
          </div>
        </div>
      </div>
    </div>
  </section>;
}