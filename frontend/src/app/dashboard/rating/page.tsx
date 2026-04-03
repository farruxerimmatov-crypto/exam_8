'use client';
import { useEffect, useState } from 'react';
import { groupsApi, ratingApi } from '@/lib/api';

const medals: Record<number,string> = {1:'🥇',2:'🥈',3:'🥉'};

export default function RatingPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [gid, setGid] = useState('');
  const [rating, setRating] = useState<any[]>([]);
  useEffect(() => { groupsApi.getAll().then(r => setGroups(r.data)); }, []);
  useEffect(() => { if(gid) ratingApi.getGroup(gid).then(r => setRating(r.data)); }, [gid]);

  return (
    <div>
      <h1 style={{fontSize:'1.5rem',fontWeight:700,marginBottom:'1.5rem'}}>🏆 Guruh reytingi</h1>
      <select className="input" style={{maxWidth:260,marginBottom:'1.5rem'}} value={gid} onChange={e=>setGid(e.target.value)}>
        <option value="">Guruhni tanlang</option>
        {groups.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
      </select>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        {rating.map(({rank,fullName,totalScore})=>(
          <div key={rank} className="card" style={{padding:'1rem',display:'flex',alignItems:'center',gap:16}}>
            <span style={{fontSize:28,width:40,textAlign:'center'}}>{medals[rank]||`#${rank}`}</span>
            <div style={{flex:1}}>
              <p style={{fontWeight:600,margin:0}}>{fullName}</p>
              <div style={{width:'100%',background:'#f3f4f6',borderRadius:99,height:8,marginTop:8}}>
                <div style={{width:`${Math.min((totalScore/500)*100,100)}%`,height:8,borderRadius:99,background:'#6366f1',transition:'width .5s'}} />
              </div>
            </div>
            <span style={{fontWeight:700,fontSize:18,color:'#6366f1'}}>{totalScore} ball</span>
          </div>
        ))}
      </div>
    </div>
  );
}
