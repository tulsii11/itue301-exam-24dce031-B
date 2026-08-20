import { useState } from "react";

function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    timeSlot: "",
  });
  const [selectedDoctor, setSelectedDoctor] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "doctorName") setSelectedDoctor(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking submitted:", formData);
  };

  return (
    <div className="page-content">
      <h1>Book an Appointment</h1>
      <form onSubmit={handleSubmit}>
        <input name="patientName" placeholder="Patient Name" value={formData.patientName} onChange={handleChange} />
        <input name="doctorName" placeholder="Doctor Name" value={formData.doctorName} onChange={handleChange} />
        <input name="date" type="date" value={formData.date} onChange={handleChange} />
        <input name="timeSlot" placeholder="Time Slot" value={formData.timeSlot} onChange={handleChange} />
        <button type="submit">Book</button>
      </form>

      <p>Patient Name entered: {formData.patientName}</p>
      <p>Doctor Selected: {selectedDoctor}</p>
    </div>
  );
}

export default BookingPage;