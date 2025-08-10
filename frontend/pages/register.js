// frontend/pages/register.js

import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import axios from 'axios';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
            // Selepas berjaya, arahkan pengguna ke laman log masuk untuk log masuk kali pertama
            router.push('/login?status=registered'); 
        } catch (err) {
            setError(err.response?.data?.msg || 'Pendaftaran gagal. Sila cuba lagi.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Daftar Akaun - IKM Learning Platform</title>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:wght@600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
            </Head>

            <div className="auth-container">
                <div className="info-panel">
                    <div className="info-content">
                        <h1 className="platform-name">IKM Learning Platform</h1>
                        <p className="tagline">Sertai komuniti pembelajar kami dan mulakan perjalanan kemahiran anda.</p>
                    </div>
                </div>

                <div className="form-panel">
                    <div className="form-wrapper">
                        <h2 className="form-title">Cipta Akaun Baru</h2>
                        <form onSubmit={handleSubmit} noValidate>
                            {error && <p className="error-message">{error}</p>}
                            
                            <div className="input-group">
                                <label htmlFor="name">Nama Penuh</label>
                                <input 
                                    type="text" 
                                    id="name"
                                    value={name} 
                                    onChange={(e) => setName(e.target.value)} 
                                    required 
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="email">Alamat Email</label>
                                <input 
                                    type="email" 
                                    id="email"
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required 
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="password">Kata Laluan</label>
                                <input 
                                    type="password" 
                                    id="password"
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    required 
                                    minLength="6"
                                />
                            </div>

                            <button type="submit" className="submit-button" disabled={loading}>
                                {loading ? 'Mendaftar...' : 'Daftar Akaun'}
                            </button>
                        </form>
                        <p className="switch-link">
                            Sudah mempunyai akaun? 
                            <Link href="/login">
                                Log Masuk di sini
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                body {
                    margin: 0;
                    font-family: 'Inter', sans-serif;
                    background-color: #F4F6F8;
                }
            `}</style>

            <style jsx>{`
                /* Menggunakan semula SEMUA gaya dari login.js untuk konsistensi */
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                .auth-container { /* Menamakan semula untuk semantik, tapi struktur sama */
                    display: flex;
                    min-height: 100vh;
                    width: 100%;
                    animation: fadeIn 0.8s ease-in-out;
                }

                .info-panel {
                    flex-basis: 45%;
                    background-color: #0A2463; 
                    background-image: linear-gradient(to top right, #0A2463, #183D8F);
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px;
                    display: none;
                }
                @media (min-width: 992px) {
                    .info-panel {
                        display: flex;
                    }
                }

                .info-content {
                    text-align: center;
                }
                
                .platform-name {
                    font-family: 'Lora', serif;
                    font-size: 2.8rem;
                    font-weight: 600;
                    margin-bottom: 16px;
                }

                .tagline {
                    font-size: 1.1rem;
                    line-height: 1.6;
                    opacity: 0.8;
                }

                .form-panel {
                    flex-basis: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 40px 20px;
                    background-color: #FFFFFF;
                }
                @media (min-width: 992px) {
                    .form-panel {
                        flex-basis: 55%;
                    }
                }

                .form-wrapper {
                    max-width: 400px;
                    width: 100%;
                }
                
                .form-title {
                    font-family: 'Poppins', sans-serif;
                    font-size: 2rem;
                    font-weight: 600;
                    color: #1A1A1A;
                    text-align: center;
                    margin-bottom: 32px;
                }

                .error-message {
                    background-color: #FFEBEE;
                    color: #C62828;
                    padding: 12px;
                    border-radius: 8px;
                    font-size: 0.9rem;
                    text-align: center;
                    margin-bottom: 20px;
                }

                .input-group {
                    margin-bottom: 20px;
                }

                .input-group label {
                    display: block;
                    font-size: 0.9rem;
                    font-weight: 500;
                    color: #444;
                    margin-bottom: 8px;
                }

                .input-group input {
                    width: 100%;
                    padding: 12px 16px;
                    border: 1px solid #D1D5DB;
                    border-radius: 8px;
                    font-size: 1rem;
                    transition: border-color 0.2s, box-shadow 0.2s;
                }

                .input-group input:focus {
                    outline: none;
                    border-color: #0A2463;
                    box-shadow: 0 0 0 3px rgba(10, 36, 99, 0.1);
                }
                
                .submit-button {
                    width: 100%;
                    padding: 14px;
                    background-color: #0A2463;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background-color 0.3s, transform 0.2s;
                    margin-top: 10px; /* Ruang tambahan sebelum butang */
                }
                .submit-button:hover:not(:disabled) {
                    background-color: #081f4b;
                    transform: translateY(-2px);
                }
                .submit-button:disabled {
                    background-color: #A0AEC0;
                    cursor: not-allowed;
                }

                .switch-link { /* Menamakan semula dari .register-link */
                    text-align: center;
                    margin-top: 24px;
                    font-size: 0.95rem;
                    color: #444;
                }
                
                .switch-link :global(a) {
                    color: #0A2463;
                    font-weight: 600;
                    text-decoration: none;
                    margin-left: 4px;
                }
                .switch-link :global(a):hover {
                    text-decoration: underline;
                }
            `}</style>
        </>
    );
}