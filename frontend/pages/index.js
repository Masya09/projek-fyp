// frontend/pages/index.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

// Data dummy (dikekalkan untuk fallback)
const DUMMY_COURSES = [
  { id: 1, title: 'Asas Reka Bentuk UI/UX dengan Figma', description: 'Pelajari prinsip asas reka bentuk antaramuka dan pengalaman pengguna dari awal hingga akhir.', instructorName: 'Artisan Antaramuka', category: 'Reka Bentuk' },
  { id: 2, title: 'Pengenalan kepada React & Next.js', description: 'Bina aplikasi web moden yang pantas dan dinamik menggunakan teknologi frontend terkini.', instructorName: 'En. Zulkifli', category: 'Pembangunan Web' },
  { id: 3, title: 'Strategi Pemasaran Digital 2025', description: 'Kuasai seni pemasaran dalam talian, dari SEO, SEM, hingga ke media sosial untuk melonjakkan jenama anda.', instructorName: 'Puan Aisha', category: 'Pemasaran' },
];

export default function HomePage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUser({ name: 'Pelajar Contoh', role: 'student' });
    }

    const fetchCourses = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/courses');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        console.warn('Gagal memuatkan data dari API. Menggunakan data dummy.', err);
        setError('Gagal memuatkan data kursus. Memaparkan senarai contoh.');
        setCourses(DUMMY_COURSES);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    router.push('/');
  };

  return (
    <>
      <Head>
        {/* Pautan fon telah dialihkan ke _document.js */}
        <title>Portal Utama - IKM Learning Platform</title>
      </Head>

      <div className="page-wrapper">
        <nav className="top-navigation">
            <div className="logo">
                <Link href="/">IKM Learning Platform</Link>
            </div>
            <div className="auth-buttons">
                {user ? (
                    <>
                        <span className="welcome-user">Selamat kembali, {user.name}!</span>
                        <button onClick={handleLogout} className="nav-button secondary">Log Keluar</button>
                    </>
                ) : (
                    <>
                        <Link href="/login" className="nav-button secondary">Log Masuk</Link>
                        <Link href="/register" className="nav-button primary">Daftar</Link>
                    </>
                )}
            </div>
        </nav>
        
        <header className="hero-section">
          <h1>Portal Pembelajaran Digital IKM</h1>
          <p className="subtitle">Pusat sehenti anda untuk sumber akademik, pengumuman, dan katalog kursus.</p>
        </header>

        <main className="main-content">
            <div className="dashboard-grid">
                <div className="quick-access-panel">
                    <h3>Laluan Pantas</h3>
                    <div className="access-links">
                        <Link href={user ? "/dashboard" : "/login"} className="access-card">
                            <div className="card-icon">🎓</div>
                            <h4>Papan Pemuka Pelajar</h4>
                            <p>Lihat kursus, gred & tugasan anda.</p>
                        </Link>
                        <Link href={user ? "/lecturer-portal" : "/login"} className="access-card">
                            <div className="card-icon">💼</div>
                            <h4>Portal Pensyarah</h4>
                            <p>Urus kursus, bahan & penilaian.</p>
                        </Link>
                    </div>
                </div>

                <div className="announcement-panel">
                    <h3><div className="live-dot"></div>Pengumuman Terkini</h3>
                    <div className="announcement-item">
                        <h4>Taklimat Pendaftaran Kursus Semester Baru</h4>
                        <p>Semua pelajar diwajibkan hadir ke taklimat yang akan diadakan pada 15 Ogos 2025. Sila semak emel untuk butiran lanjut.</p>
                        <span className="date">Diterbitkan: 01 Ogos 2025</span>
                    </div>
                </div>
            </div>

            <section className="course-catalog">
              <h2>Terokai Katalog Kursus</h2>
              {loading && <p className="status-text">Sedang memuatkan kursus...</p>}
              {error && !loading && <p className="status-text error-text">{error}</p>}
              <div className="course-grid">
                {courses.slice(0, 3).map((course, index) => (
                  <div key={course.id} className="course-card" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="card-image-placeholder"></div>
                    <div className="card-content">
                        <span className="course-category">{course.category || 'Umum'}</span>
                        <h3 className="course-title">{course.title}</h3>
                        <p className="course-description">{course.description}</p>
                        <p className="course-instructor">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            {course.instructorName}
                        </p>
                        <button className="cta-button">Maklumat Lanjut</button>
                    </div>
                  </div>
                ))}
              </div>
               <div className="view-all-courses">
                   <Link href="/courses" className="nav-button primary">Lihat Semua Kursus →</Link>
               </div>
            </section>
        </main>
        
        <footer className="main-footer">
            <p>© {new Date().getFullYear()} IKM Learning Platform. Hak Cipta Terpelihara.</p>
            <div className="footer-links">
                <Link href="/about">Tentang Kami</Link>
                <Link href="/contact">Hubungi Kami</Link>
                <Link href="/privacy">Dasar Privasi</Link>
            </div>
        </footer>
      </div>

      <style jsx global>{`
        body { margin: 0; background-color: #F8F9FA; color: #212529; font-family: 'Inter', sans-serif; }
      `}</style>
      
      <style jsx>{`
        /* ... SEMUA GAYA JSX YANG LAIN KEKAL SAMA ... */
        .page-wrapper { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .top-navigation { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid #DEE2E6; }
        .logo a { font-family: 'Poppins', sans-serif; font-size: 1.5rem; font-weight: 700; color: #0A2463; text-decoration: none; }
        .auth-buttons { display: flex; align-items:center; gap: 16px; }
        .welcome-user { font-weight: 500; color: #495057; }
        .nav-button { font-family: 'Poppins', sans-serif; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-size: 0.9rem; font-weight: 600; transition: all 0.3s ease; border: 2px solid transparent; cursor: pointer; text-align: center; }
        .nav-button.primary { background-color: #0A2463; color: white; }
        .nav-button.primary:hover { background-color: #081f4b; transform: translateY(-2px); }
        .nav-button.secondary { background-color: transparent; color: #0A2463; border-color: #0A2463; }
        .nav-button.secondary:hover { background-color: #0A2463; color: white; }
        .hero-section { text-align: center; padding: 64px 0; }
        .hero-section h1 { font-family: 'Poppins', sans-serif; font-size: 3rem; font-weight: 700; color: #0A2463; margin: 0 0 16px; }
        .hero-section .subtitle { font-size: 1.2rem; color: #495057; max-width: 700px; margin: 0 auto; line-height: 1.6; }
        .main-content { padding: 32px 0; }
        .dashboard-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 32px; margin-bottom: 64px; }
        @media (max-width: 992px) { .dashboard-grid { grid-template-columns: 1fr; } }
        .quick-access-panel h3, .announcement-panel h3 { font-family: 'Poppins', sans-serif; font-size: 1.25rem; color: #0A2463; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;}
        .access-links { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .access-card { display: block; background: #fff; border-radius: 12px; padding: 24px; text-decoration: none; color: inherit; border: 1px solid #DEE2E6; transition: all 0.3s ease; }
        .access-card:hover { transform: translateY(-5px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); border-color: #0A2463; }
        .card-icon { font-size: 2rem; margin-bottom: 12px; }
        .access-card h4 { font-family: 'Poppins', sans-serif; font-size: 1.1rem; margin: 0 0 8px; color: #212529; }
        .access-card p { font-size: 0.9rem; line-height: 1.5; color: #6C757D; margin: 0; }
        .announcement-panel { background: #fff; border-radius: 12px; padding: 24px; border: 1px solid #DEE2E6; }
        .live-dot { height: 8px; width: 8px; background-color: #e63946; border-radius: 50%; animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(230, 57, 70, 0.7); } 70% { box-shadow: 0 0 0 10px rgba(230, 57, 70, 0); } 100% { box-shadow: 0 0 0 0 rgba(230, 57, 70, 0); } }
        .announcement-item h4 { font-size: 1rem; font-weight: 700; margin: 0 0 8px; }
        .announcement-item p { font-size: 0.9rem; line-height: 1.6; margin: 0 0 12px; }
        .date { font-size: 0.8rem; color: #6C757D; }
        .course-catalog h2 { font-family: 'Poppins', sans-serif; font-size: 2rem; text-align: center; color: #0A2463; margin-bottom: 40px; }
        .course-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 30px; }
        .view-all-courses { text-align: center; margin-top: 40px; }
        .main-footer { text-align: center; padding: 32px 0; margin-top: 64px; border-top: 1px solid #DEE2E6; color: #6C757D; font-size: 0.9rem; }
        .footer-links { margin-top: 16px; }
        .footer-links a { color: #495057; text-decoration: none; margin: 0 12px; font-weight: 500; }
        .footer-links a:hover { text-decoration: underline; color: #0A2463; }
        .course-card{background:#fff;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.05);overflow:hidden;transition:transform .3s ease,box-shadow .3s ease;opacity:0;animation:fadeInSlideUp .5s ease-out forwards;display:flex;flex-direction:column}.course-card:hover{transform:translateY(-8px);box-shadow:0 12px 24px rgba(0,0,0,.1)}.card-image-placeholder{height:180px;background-color:#CED4DA;}.card-content{padding:24px;display:flex;flex-direction:column;flex-grow:1}.course-category{font-family:'Poppins',sans-serif;font-size:.75rem;font-weight:600;color:#0A2463;background-color:#E9ECEF;padding:4px 8px;border-radius:6px;text-transform:uppercase;align-self:flex-start;margin-bottom:12px}.course-title{font-family:'Poppins',sans-serif;font-size:1.25rem;margin:0 0 12px;color:#212529}.course-description{font-size:.95rem;line-height:1.6;color:#495057;margin:0 0 20px;flex-grow:1}.course-instructor{display:flex;align-items:center;gap:8px;font-size:.9rem;font-weight:500;color:#495057;margin-bottom:24px}.cta-button{font-family:'Poppins',sans-serif;background-color:#0A2463;color:#fff;border:none;padding:12px 20px;border-radius:8px;cursor:pointer;font-size:1rem;font-weight:600;text-align:center;transition:background-color .3s ease;width:100%}.cta-button:hover{background-color:#081f4b;}
      `}</style>
    </>
  );
}