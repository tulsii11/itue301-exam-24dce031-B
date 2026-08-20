import AppointmentCard from "../components/AppointmentCard";

function HomePage() {
  const sampleAppointments = [
    { patientName: "Riya Shah", doctorName: "Dr. Mehta", date: "2026-08-21", timeSlot: "10:00 AM", status: "confirmed" },
    { patientName: "Aman Patel", doctorName: "Dr. Rao", date: "2026-08-22", timeSlot: "11:30 AM", status: "pending" },
    { patientName: "Sneha Joshi", doctorName: "Dr. Iyer", date: "2026-08-20", timeSlot: "3:00 PM", status: "cancelled" },
  ];

  return (
    <div className="page-content">
      <section className="hero">
        <div className="hero-logo">➕</div>
        <h1 className="hero-title">MedCare Plus</h1>
        <p className="hero-tagline">Your health, our priority — book appointments with ease.</p>
      </section>

      <section>
        <h2 className="section-heading">Recent Appointments</h2>
        {sampleAppointments.map((appt, idx) => (
          <AppointmentCard key={idx} {...appt} />
        ))}
      </section>
    </div>
  );
}

export default HomePage;