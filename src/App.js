import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    experience: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`ส่งใบสมัครแล้ว!\nชื่อ: ${formData.name}\nอีเมล: ${formData.email}\nประสบการณ์: ${formData.experience}`);
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>📄 ใบสมัครงาน-สารัตถ์</h2>
      <form onSubmit={handleSubmit}>
        <label>ชื่อ:</label>
        <input name="name" onChange={handleChange} required /><br />

        <label>อีเมล:</label>
        <input name="email" type="email" onChange={handleChange} required /><br />

        <label>ประสบการณ์:</label>
        <textarea name="experience" onChange={handleChange} /><br />

        <button type="submit">ส่งใบสมัคร-สารัตถ์</button>
      </form>
    </div>
  );
}

export default App;
