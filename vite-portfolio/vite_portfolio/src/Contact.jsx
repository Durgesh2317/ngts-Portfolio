import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.push({ ...formData, date: new Date().toLocaleString() });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    setFormData({ name: '', email: '', message: '' });
    alert('🎉 Thank you for contacting me!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Contact Me</h1>
      <div className="form-group">
        <input type="text" placeholder="Enter your name" name="name" value={formData.name} onChange={handleChange} required />
        <input type="email" placeholder="Enter your email" name="email" value={formData.email} onChange={handleChange} required />
        <textarea id="message" placeholder="Enter your message" name="message" value={formData.message} onChange={handleChange} required></textarea>
      </div>
      <button id="ct-btn" type="submit">Submit</button>
    </form>
  );
}

export default Contact;
