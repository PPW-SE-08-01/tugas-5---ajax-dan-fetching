import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import React from 'react';
const USERS_ENDPOINT = "https://jsonplaceholder.typicode.com/users";

function initials(fullName = "") {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function UserRow({ person, number }) {
  return (
    <tr>
      <td className="number-cell">{number.toString().padStart(2, "0")}</td>
      <td>
        <div className="person">
          <span className="avatar">{initials(person.name)}</span>
          <div>
            <strong>{person.name}</strong>
            <small>@{person.username}</small>
          </div>
        </div>
      </td>
      <td><a href={`mailto:${person.email}`}>{person.email}</a></td>
      <td>{person.phone}</td>
      <td><a href={`https://${person.website}`} target="_blank" rel="noreferrer">{person.website}</a></td>
      <td className="company-cell">{person.company.name}</td>
    </tr>
  );
}

export default function App() {
  const [people, setPeople] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPeople() {
      try {
        const result = await axios.get(USERS_ENDPOINT);
        if (active) setPeople(result.data);
      } catch {
        if (active) setProblem("Data belum berhasil diambil. Periksa koneksi internet lalu coba muat ulang.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPeople();
    return () => { active = false; };
  }, []);

  const visiblePeople = useMemo(() => {
    const searchTerm = keyword.trim().toLowerCase();
    if (!searchTerm) return people;
    return people.filter((person) =>
      [person.name, person.username, person.email, person.company.name]
        .some((field) => field.toLowerCase().includes(searchTerm))
    );
  }, [people, keyword]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">PD</div>
        <div className="brand-copy"><b>People Directory</b><span>Data pengguna publik</span></div>
        <span className="student-tag">WEB PRACTICE · 05</span>
      </header>

      <section className="intro">
        <p className="eyebrow">USER MANAGEMENT</p>
        <h1>Kenali pengguna<br /><span>dalam satu tampilan.</span></h1>
        <p className="intro-text">Daftar informasi pengguna dari JSONPlaceholder. Gunakan pencarian untuk menemukan profil dengan cepat.</p>
      </section>

      <section className="directory-card">
        <div className="card-heading">
          <div>
            <h2>Daftar pengguna</h2>
            <p>Informasi kontak dan perusahaan</p>
          </div>
          <span className="count-pill">{people.length} users</span>
        </div>

        <div className="toolbar">
          <div className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Cari nama, username, email, atau perusahaan..."
              aria-label="Cari pengguna"
            />
            {keyword && <button className="clear-search" onClick={() => setKeyword("")} aria-label="Hapus pencarian">×</button>}
          </div>
          <span className="result-label">{loading ? "Memuat data..." : `${visiblePeople.length} hasil`}</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>No.</th><th>Nama pengguna</th><th>Email</th><th>Telepon</th><th>Website</th><th>Perusahaan</th></tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan="6"><div className="notice"><span className="spinner" /> Mengambil data pengguna...</div></td></tr>}
              {!loading && problem && <tr><td colSpan="6"><div className="notice error">{problem}</div></td></tr>}
              {!loading && !problem && visiblePeople.map((person, index) => (
                <UserRow key={person.id} person={person} number={index + 1} />
              ))}
              {!loading && !problem && visiblePeople.length === 0 && (
                <tr><td colSpan="6"><div className="empty-state"><span>⌕</span><b>Pengguna tidak ditemukan</b><p>Coba kata kunci lain atau hapus pencarian.</p></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="card-footer"><span><i className="status-dot" /> Sumber: JSONPlaceholder API</span><span>Data ditampilkan secara client-side</span></footer>
      </section>
      <footer className="page-footer">Designed & coded by Ghina Hasna Putri Tinimada <span>· 103122400031</span></footer>
    </main>
  );
}