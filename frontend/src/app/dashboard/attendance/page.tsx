'use client';
import { useEffect, useState } from 'react';
import { groupsApi, attendanceApi } from '@/lib/api';

const sLabel: Record<string,string> = { PRESENT:'Keldi', ABSENT:'Kelmadi', LATE:'Kechikdi' };
const sColor: Record<string,string> = { PRESENT:'badge-green', ABSENT:'badge-red', LATE:'badge-yellow' };

export default function AttendancePage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [gid, setGid] = useState('');
  const [lessons, setLessons] = useState<any[]>([]);
  const [lid, setLid] = useState('');
  const [list, setList] = useState<any[]>([]);

  useEffect(() => { groupsApi.getAll().then(r => setGroups(r.data)); }, []);
  useEffect(() => { if(gid) groupsApi.getLessons(gid).then(r => setLessons(r.data)); }, [gid]);
  useEffect(() => { if(gid && lid) attendanceApi.getGroup(gid, lid).then(r => setList(r.data)); }, [gid, lid]);

  const mark = async (studentId: string, status: string) => {
    await attendanceApi.markManual({ studentId, lessonId: lid, status });
    attendanceApi.getGroup(gid, lid).then(r => setList(r.data));
  };

  return (
    <div>
      <h1 style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'1.5rem'}}>✅ Davomat</h1>
      <div style={{display:'flex',gap:12,marginBottom:'1.5rem'}}>
        <select className="input" style={{maxWidth:260}} value={gid} onChange={e=>{setGid(e.target.value);setLid('');}}>
          <option value="">Guruhni tanlang</option>
          {groups.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <select className="input" style={{maxWidth:260}} value={lid} onChange={e=>setLid(e.target.value)} disabled={!gid}>
          <option value="">Darsni tanlang</option>
          {lessons.map(l=><option key={l.id} value={l.id}>{new Date(l.date).toLocaleDateString('uz-UZ')}</option>)}
        </select>
      </div>
      {list.length > 0 && (
        <div className="card" style={{overflow:'hidden'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead style={{background:'#f9fafb'}}><tr>
              {["O'quvchi","Holat","Amallar"].map(h=><th key={h} style={{padding:'0.75rem 1rem',textAlign:'left',fontSize:12,color:'#6b7280',textTransform:'uppercase'}}>{h}</th>)}
            </tr></thead>
            <tbody>{list.map(a=>(
              <tr key={a.id} style={{borderTop:'1px solid #f3f4f6'}}>
                <td style={{padding:'0.75rem 1rem',fontWeight:500}}>{a.student?.fullName}</td>
                <td style={{padding:'0.75rem 1rem'}}><span className={sColor[a.status]||'badge-gray'}>{sLabel[a.status]||a.status}</span></td>
                <td style={{padding:'0.75rem 1rem'}}>
                  <div style={{display:'flex',gap:6}}>{['PRESENT','LATE','ABSENT'].map(s=>(
                    <button key={s} onClick={()=>mark(a.student.id,s)}
                      style={{padding:'2px 10px',borderRadius:12,border:'1px solid',borderColor: a.status===s?'#6366f1':'#e5e7eb',background: a.status===s?'#6366f1':'none',color: a.status===s?'#fff':'#6b7280',cursor:'pointer',fontSize:12}}>
                      {sLabel[s]}
                    </button>
                  ))}</div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
