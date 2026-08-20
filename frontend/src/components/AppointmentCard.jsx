function AppointmentCard({ patientName, doctorName, date, timeSlot, status }) {
  const statusClass =
    status === "confirmed" ? "status confirmed" :
    status === "pending" ? "status pending" :
    "status cancelled";

  return (
    <div className="appointment-card">
      <p><strong>Patient:</strong> {patientName}</p>
      <p><strong>Doctor:</strong> {doctorName}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Time Slot:</strong> {timeSlot}</p>
      <p><strong>Status:</strong> <span className={statusClass}>{status}</span></p>
    </div>
  );
}

export default AppointmentCard;