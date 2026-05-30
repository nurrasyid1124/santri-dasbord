function StudentCard({ student }) {
  const getNilaiColor = (nilai) => {
    if (nilai >= 85) return "nilai-hijau";
    if (nilai >= 70) return "nilai-kuning";
    if (nilai <= 70) return "nilai-merah";
  };

  return (
    <div className="student-card">
      <div className="card-header">
        <img
          src={student.foto}
          alt={`Foto ${student.nama}`}
          className="card-foto"
        />
        <span className={`badge ${student.status === "Aktif" ? "badge-aktif" : "badge-tidak-aktif"}`}>
          {student.status}
        </span>
      </div>
      <div className="card-body">
        <h3 className="card-nama">{student.nama}</h3>
        <p className="card-nisn">NISN: {student.nisn}</p>
        <p className="card-kelas">Kelas: {student.kelas}</p>
        <div className="card-nilai">
          <span className={`nilai-badge ${getNilaiColor(student.nilai)}`}>
            {student.nilai}
          </span>
        </div>
        {student.alamat && (
          <p className="card-alamat">📍 {student.alamat}</p>
        )}
        {student.hobby && (
          <p className="card-hobby">🎯 {student.hobby}</p>
        )}
      </div>
    </div>
  );
}

export default StudentCard;