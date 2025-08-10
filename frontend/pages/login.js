// frontend/pages/login.js

import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import axios from 'axios'; // Pastikan baris ini ada dan tidak dikomen

export default function LoginPage() {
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
            // Logik simulasi telah dibuang.
            // Panggilan API sebenar ke backend anda kini digunakan.
            const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });

            // Simpan token yang diterima dari backend ke localStorage
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }
            
            // Arahkan pengguna ke halaman utama selepas log masuk berjaya
            router.push('/');

        } catch (err) {
            // Mesej ralat kini akan memaparkan mesej sebenar dari backend anda
            setError(err.response?.data?.msg || 'Log masuk gagal. Sila semak semula butiran anda.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Log Masuk - IKM Learning Platform</title>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:wght@600&family=Poppins:wght@600;700&display=swap" rel="stylesheet" />
            </Head>

            <div className="login-container">
                <div className="info-panel">
                    <div className="info-content">
                        <h1 className="platform-name">IKM Learning Platform</h1>
                        <p className="tagline">Membina Generasi Berilmu, Berkemahiran Tinggi.</p>
                    </div>
                </div>

                <div className="form-panel">
                    <div className="form-wrapper">
                        <h2 className="form-title">Log Masuk Akaun</h2>
                        <form onSubmit={handleSubmit} noValidate>
                            {error && <p className="error-message">{error}</p>}
                            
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
                                />
                            </div>

                            <div className="form-footer">
                                <Link href="/forgot-password" className="forgot-password-link">
                                    Lupa kata laluan?
                                </Link>
                            </div>

                            <button type="submit" className="login-button" disabled={loading}>
                                {loading ? 'Memproses...' : 'Log Masuk'}
                            </button>
                        </form>
                        <p className="register-link">
                            Belum mempunyai akaun? 
                            <Link href="/register">
                                Daftar di sini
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
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                .login-container {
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
                
                .form-footer {
                    display: flex;
                    justify-content: flex-end;
                    margin-bottom: 24px;
                }
                
                .forgot-password-link {
                    font-size: 0.9rem;
                    color: #0A2463;
                    text-decoration: none;
                    font-weight: 500;
                }
                .forgot-password-link:hover {
                    text-decoration: underline;
                }
                
                .login-button {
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
                }
                .login-button:hover:not(:disabled) {
                    background-color: #081f4b;
                    transform: translateY(-2px);
                }
                .login-button:disabled {
                    background-color: #A0AEC0;
                    cursor: not-allowed;
                }

                .register-link {
                    text-align: center;
                    margin-top: 24px;
                    font-size: 0.95rem;
                    color: #444;
                }
                
                .register-link :global(a) {
                    color: #0A2463;
                    font-weight: 600;
                    text-decoration: none;
                    margin-left: 4px;
                }
                .register-link :global(a):hover {
                    text-decoration: underline;
                }
            `}</style>
        </>
    );
}