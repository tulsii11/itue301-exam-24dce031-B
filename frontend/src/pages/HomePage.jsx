import AppointmentCard from "../components/AppointmentCard";

function HomePage() {
  const sampleAppointments = [
    { patientName: "Riya Shah", doctorName: "Dr. Mehta", date: "2026-08-21", timeSlot: "10:00 AM", status: "confirmed" },
    { patientName: "Aman Patel", doctorName: "Dr. Rao", date: "2026-08-22", timeSlot: "11:30 AM", status: "pending" },
    { patientName: "Sneha Joshi", doctorName: "Dr. Iyer", date: "2026-08-20", timeSlot: "3:00 PM", status: "cancelled" },
  ];

  return (
    <div>
      <h1>MedCare Plus — Appointments</h1>
      {sampleAppointments.map((appt, idx) => (
        <AppointmentCard key={idx} {...appt} />
      ))}
    </div>
  );
}

export default HomePage;