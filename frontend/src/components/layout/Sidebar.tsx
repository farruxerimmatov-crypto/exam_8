'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';

const menu = [
  { href: '/dashboard', label: 'Bosh sahifa', icon: '🏠' },
  { href: '/dashboard/students', label: "O'quvchilar", icon: '👥' },
  { href: '/dashboard/attendance', label: 'Davomat', icon: '✅' },
  { href: '/dashboard/payment', label: "To'lovlar", icon: '💳' },
  { href: '/dashboard/homework', label: 'Vazifalar', icon: '📝' },
  { href: '/dashboard/rating', label: 'Reyting', icon: '🏆' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const router = useRouter();
  return (
    <aside style={{position:'fixed',left:0,top:0,height:'100vh',width:240,background:'#fff',borderRight:'1px solid #e5e7eb',display:'flex',flexDirection:'column',zIndex:50}}>
      <div style={{padding:'1.5rem',borderBottom:'1px solid #f3f4f6'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div style={{width:40,height:40,background:'#6366f1',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',fontSize:20}}>🎓</div>
          <div><p style={{fontWeight:700,margin:0,fontSize:15}}>EduBot</p><p style={{color:'#9ca3af',margin:0,fontSize:11}}>{user?.role || 'Admin'}</p></div>
        </div>
      </div>
      <nav style={{flex:1,padding:'1rem',display:'flex',flexDirection:'column',gap:4,overflowY:'auto'}}>
        {menu.map(item => (
          <Link key={item.href} href={item.href} style={{
            display:'flex',alignItems:'center',gap:10,padding:'0.625rem 0.75rem',borderRadius:8,fontSize:14,fontWeight:500,textDecoration:'none',
            background: pathname===item.href ? '#6366f1' : 'transparent',
            color: pathname===item.href ? '#fff' : '#4b5563',
          }}>
            <span>{item.icon}</span><span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div style={{padding:'1rem',borderTop:'1px solid #f3f4f6'}}>
        <button onClick={()=>{logout();router.push('/login');}}
          style={{width:'100%',padding:'0.5rem',borderRadius:8,border:'1px solid #fecaca',background:'none',color:'#ef4444',cursor:'pointer',fontSize:14}}>
          🚪 Chiqish
        </button>
      </div>
    </aside>
  );
}
