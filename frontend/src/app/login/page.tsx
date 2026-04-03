'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store/auth';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const { data } = await authApi.login({ phone, password });
      setAuth(data.access_token, data.user);
      router.push('/dashboard');
    } catch { setError("Telefon raqam yoki parol noto'g'ri"); }
    finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'linear-gradient(135deg,#eef2ff,#f5f3ff)'}}>
      <div className="card" style={{padding:'2rem',width:'100%',maxWidth:'400px'}}>
        <div style={{textAlign:'center',marginBottom:'2rem'}}>
          <div style={{width:64,height:64,background:'#6366f1',borderRadius:16,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 1rem',fontSize:32}}>🎓</div>
          <h1 style={{fontSize:'1.5rem',fontWeight:700,margin:0}}>EduBot</h1>
          <p style={{color:'#9ca3af',marginTop:4,fontSize:14}}>Ta'lim markazi boshqaruvi</p>
        </div>
        <form onSubmit={handleLogin} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
          <div>
            <label style={{display:'block',fontSize:14,fontWeight:500,marginBottom:4}}>Telefon raqam</label>
            <input className="input" type="tel" placeholder="+998901234567" value={phone} onChange={e=>setPhone(e.target.value)} required />
          </div>
          <div>
            <label style={{display:'block',fontSize:14,fontWeight:500,marginBottom:4}}>Parol</label>
            <input className="input" type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          {error && <p style={{color:'#ef4444',fontSize:14}}>{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary" style={{justifyContent:'center',padding:'0.75rem'}}>
            {loading ? 'Kirish...' : 'Tizimga kirish'}
          </button>
        </form>
        <p style={{textAlign:'center',marginTop:'1rem',fontSize:12,color:'#9ca3af'}}>Demo: +998901000001 / admin123456</p>
      </div>
    </div>
  );
}
