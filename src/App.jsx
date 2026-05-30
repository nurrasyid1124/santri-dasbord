import { useState } from "react";
import StudentCardList from "./components/StudentCardList";
import "./styles/App.css";
import "./styles/StudentCard.css";
import "./styles/StudentCardList.css";

function App() {
  const [filterKelas, setFilterKelas] = useState ("Semua");

  const students = [
  {
    id: 1,
    nama: "Andi Pratama",
    kelas: "XII-B",
    nisn: "0012345678",
    foto: "https://i.pravatar.cc/150?img=1",
    nilai: 88,
    status: "Aktif",
    alamat: "Bandung, Jawa Barat",
    hobby: "Membaca, Coding"
  },
  {
    id: 2,
    nama: "Siti Rahmawati",
    kelas: "XII-A",
    nisn: "0012345679",
    foto: "https://i.pravatar.cc/150?img=5",
    nilai: 92,
    status: "Aktif",
    alamat: "Jakarta Pusat, DKI Jakarta",
    hobby: "Menari, Melukis"
  },
  {
    id: 3,
    nama: "Budi Santoso",
    kelas: "XII-A",
    nisn: "0012345680",
    foto: "https://i.pravatar.cc/150?img=3",
    nilai: 75,
    status: "Aktif",
    alamat: "Surabaya, Jawa Timur",
    hobby: "Sepak Bola"
  },
  {
    id: 4,
    nama: "Dewi Lestari",
    kelas: "XII-A",
    nisn: "0012345681",
    foto: "https://i.pravatar.cc/150?img=9",
    nilai: 65,
    status: "Aktif",
    alamat: "Yogyakarta, DIY",
    hobby: "Membaca, Menulis"
  },
  {
    id: 5,
    nama: "Ibrahim Ibnu Abbas",
    kelas: "XII-B",
    nisn: "0012345682",
    foto: "https://i.pravatar.cc/150?img=11",
    nilai: 80,
    status: "Tidak Aktif",
    alamat: "Ambarawa, Semarang, Jawa Tengah",
    hobby: "Fotografi"
  },
  {
    id: 6,
    nama: "Fitri Handayani",
    kelas: "XII-B",
    nisn: "0012345683",
    foto: "https://i.pravatar.cc/150?img=16",
    nilai: 95,
    status: "Aktif",
    alamat: "Medan, Sumatera Utara",
    hobby: "Berenang, Memasak"
  }
];


  const kelasList = ["Semua", ...new Set(students.map((s) => s.kelas))];

  const filteredStudents =
    filterKelas === "Semua"
      ? students
      : students.filter((s) => s.kelas === filterKelas);

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Profil Siswa</h1>
        <p>Daftar data siswa HSI Boarding School</p>
        <div className="filter-container">
          {kelasList.map((kelas) => (
            <button
              key={kelas}
              className={`filter-btn ${filterKelas === kelas ? "filter-aktif" : ""}`}
              onClick={() => setFilterKelas(kelas)}
            >
              {kelas}
            </button>
          ))}
        </div>
      </header>
      <main className="app-main">
        <StudentCardList students={filteredStudents} />
      </main>
    </div>
  );
}

export default App;