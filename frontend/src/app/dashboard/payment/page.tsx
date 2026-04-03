'use client';
import { useEffect, useState } from 'react';
import { groupsApi, paymentApi } from '@/lib/api';

export default function PaymentPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [gid, setGid] = useState('');
  const [list, setList] = useState<any[]>([]);
  const now = new Date();

  useEffect(() => { groupsApi.getAll().then(r => setGroups(r.data)); }, []);
  useEffect(() => { if(gid) paymentApi.getMonthly(gid, now.getMonth()+1, now.getFullYear()).then(r => setList(r.data)); }, [gid]);

  return (
    <div>
      <h1 style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'1.5rem'}}>💳 To'lovlar — {now.toLocaleString('uz-UZ',{month:'long',year:'numeric'})}</h1>
      <select className="input" style={{maxWidth:260,marginBottom:'1.5rem'}} value={gid} onChange={e=>setGid(e.target.value)}>
        <option value="">Guruhni tanlang</option>
        {groups.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
      </select>
      {list.length > 0 && (
        <div className="card" style={{overflow:'hidden'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead style={{background:'#f9fafb'}}><tr>
              {["O'quvchi","Holat","Turi","Sana",""].map(h=><th key={h} style={{padding:'0.75rem 1rem',textAlign:'left',fontSize:12,color:'#6b7280',textTransform:'uppercase'}}>{h}</th>)}
            </tr></thead>
            <tbody>{list.map(({student,payment,isPaid})=>(
              <tr key={student.id} style={{borderTop:'1px solid #f3f4f6'}}>
                <td style={{padding:'0.75rem 1rem',fontWeight:500}}>{student.fullName}</td>
                <td style={{padding:'0.75rem 1rem'}}><span className={isPaid?'badge-green':'badge-red'}>{isPaid?"To'landi":"To'lanmadi"}</span></td>
                <td style={{padding:'0.75rem 1rem',color:'#6b7280'}}>{payment?.type||'—'}</td>
                <td style={{padding:'0.75rem 1rem',color:'#6b7280'}}>{payment?.paidAt?new Date(payment.paidAt).toLocaleDateString('uz-UZ'):'—'}</td>
                <td style={{padding:'0.75rem 1rem'}}>{!isPaid&&<button className="btn-primary" style={{fontSize:12,padding:'4px 12px'}}>Belgilash</button>}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
