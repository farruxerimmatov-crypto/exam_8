'use client';
import { useEffect, useState } from 'react';
import { studentsApi, groupsApi } from '@/lib/api';

export default function DashboardPage() {
  const [students, setStudents] = useState(0);
  const [groups, setGroups] = useState(0);
  useEffect(() => {
    studentsApi.getAll().then(r => setStudents(r.data.length)).catch(()=>{});
    groupsApi.getAll().then(r => setGroups(r.data.length)).catch(()=>{});
  }, []);
  const cards = [
    { label: "Jami o'quvchilar", value: students, icon: '👥', bg: '#eff6ff', color: '#2563eb' },
    { label: 'Jami guruhlar', value: groups, icon: '📚', bg: '#f5f3ff', color: '#7c3aed' },
    { label: 'Bugun keldi', value: 0, icon: '✅', bg: '#f0fdf4', color: '#16a34a' },
    { label: "To'lov kutilmoqda", value: 0, icon: '💳', bg: '#fff7ed', color: '#ea580c' },
  ];
  return (
    <div>
      <h1 style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'1.5rem'}}>🏠 Bosh sahifa</h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'1.25rem',marginBottom:'2rem'}}>
        {cards.map(c => (
          <div key={c.label} className="card" style={{padding:'1.25rem'}}>
            <div style={{width:48,height:48,borderRadius:12,background:c.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,marginBottom:12}}>{c.icon}</div>
            <p style={{fontSize:'1.75rem',fontWeight:700,margin:0,color:'#111827'}}>{c.value}</p>
            <p style={{fontSize:13,color:'#6b7280',marginTop:4}}>{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
