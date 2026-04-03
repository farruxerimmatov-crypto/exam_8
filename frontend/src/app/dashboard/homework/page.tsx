'use client';
import { useEffect, useState } from 'react';
import { groupsApi, homeworkApi } from '@/lib/api';

export default function HomeworkPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [gid, setGid] = useState('');
  const [homeworks, setHomeworks] = useState<any[]>([]);
  useEffect(() => { groupsApi.getAll().then(r => setGroups(r.data)); }, []);
  useEffect(() => { if(gid) homeworkApi.getByGroup(gid).then(r => setHomeworks(r.data)); }, [gid]);

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
        <h1 style={{fontSize:'1.5rem',fontWeight:700,margin:0}}>📝 Vazifalar</h1>
        <button className="btn-primary">+ Vazifa berish</button>
      </div>
      <select className="input" style={{maxWidth:260,marginBottom:'1.5rem'}} value={gid} onChange={e=>setGid(e.target.value)}>
        <option value="">Guruhni tanlang</option>
        {groups.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
      </select>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        {homeworks.map(h=>(
          <div key={h.id} className="card" style={{padding:'1.25rem'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
              <div>
                <h3 style={{fontWeight:600,margin:0}}>{h.title}</h3>
                {h.description && <p style={{color:'#6b7280',fontSize:14,marginTop:4}}>{h.description}</p>}
              </div>
              <div style={{textAlign:'right'}}>
                <p style={{fontSize:12,color:'#9ca3af'}}>Muddat: {new Date(h.dueDate).toLocaleDateString('uz-UZ')}</p>
                <span className="badge-gray">{h._count?.submissions||0} ta topshirdi</span>
              </div>
            </div>
          </div>
        ))}
        {gid && homeworks.length===0 && <p style={{color:'#9ca3af',textAlign:'center',padding:'2rem'}}>Vazifa yo'q</p>}
      </div>
    </div>
  );
}
