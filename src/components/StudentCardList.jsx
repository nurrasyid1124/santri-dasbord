import StudentCard from "./StudentCard";

function StudentCardList({ students }) {
  if (!students || students.length === 0) {
    return (
      <div className="empty-message">
        <p>Data siswa tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentCardList;