'use client';
import { useEffect, useState } from 'react';
import { studentsApi } from '@/lib/api';

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { studentsApi.getAll().then(r => setStudents(r.data)).finally(() => setLoading(false)); }, []);
  const filtered = students.filter(s => s.fullName.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
        <h1 style={{fontSize:'1.5rem',fontWeight:700,margin:0}}>👥 O'quvchilar</h1>
        <button className="btn-primary">+ Yangi o'quvchi</button>
      </div>
      <div className="card" style={{overflow:'hidden'}}>
        <div style={{padding:'1rem',borderBottom:'1px solid #f3f4f6'}}>
          <input className="input" style={{maxWidth:300}} placeholder="Qidirish..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        {loading ? <div style={{padding:'2rem',textAlign:'center',color:'#9ca3af'}}>Yuklanmoqda...</div> : (
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead style={{background:'#f9fafb'}}>
            <tr>{['Ism','Guruh','Telefon','Ball','Holat',''].map(h=>(
              <th key={h} style={{padding:'0.75rem 1rem',textAlign:'left',fontSize:12,color:'#6b7280',fontWeight:600,textTransform:'uppercase'}}>{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id} style={{borderTop:'1px solid #f3f4f6'}}>
                <td style={{padding:'0.75rem 1rem'}}>
                  <div style={{display:'flex',alignItems:'center',gap:10}}>
                    <div style={{width:36,height:36,borderRadius:'50%',background:'#ede9fe',color:'#6366f1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:600,fontSize:14}}>{s.fullName[0]}</div>
                    <span style={{fontWeight:500}}>{s.fullName}</span>
                  </div>
                </td>
                <td style={{padding:'0.75rem 1rem',color:'#6b7280'}}>{s.group?.name||'—'}</td>
                <td style={{padding:'0.75rem 1rem',color:'#6b7280'}}>{s.user?.phone||'—'}</td>
                <td style={{padding:'0.75rem 1rem',fontWeight:600}}>{s.totalScore}</td>
                <td style={{padding:'0.75rem 1rem'}}><span className="badge-green">Faol</span></td>
                <td style={{padding:'0.75rem 1rem'}}><button style={{color:'#6366f1',background:'none',border:'none',cursor:'pointer',fontSize:14}}>Ko'rish</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
}
