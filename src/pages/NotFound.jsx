import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty">
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamat yang kamu buka tidak ada.</p>
      <Link to="/" className="btn btn-primary">
        Ke beranda
      </Link>
    </section>
  );
}
