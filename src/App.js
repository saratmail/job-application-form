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

  const handleScreenTest = () => {
    // เปิดไฟล์ screen.html ที่อยู่ใน public
    //window.open("/screen.html", "_blank"); 
    // หรือถ้าอยากให้เปิดแทนหน้าเดิม ใช้:
     window.location.href = "/screen.html";
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>📄 ใบสมัครงาน-สารัตถ์</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">ชื่อ:</label>
        <input id="name" name="name" onChange={handleChange} required /><br />

        <label htmlFor="email">อีเมล:</label>
        <input id="email" name="email" type="email" onChange={handleChange} required /><br />

        <label htmlFor="experience">ประสบการณ์:</label>
        <textarea id="experience" name="experience" onChange={handleChange} /><br />

        <button type="submit">ส่งใบสมัคร</button>
      </form>

      {/* ปุ่มนี้จะเปิด screen.html */}
      <button type="button" onClick={handleScreenTest}>Screen Test</button>
    </div>
  );
}

export default App;
