import { forwardRef } from 'react';
import { useUserStore } from '../store/useUserStore';

export const Curriculum = forwardRef<HTMLDivElement>((_, ref) => {
  const { userData } = useUserStore();
  return (
    <div
      ref={ref}
      className="p-10 w-[210mm] h-[297mm] shadow-inner mx-auto rounded-3xl border"
      style={{
        background: 'linear-gradient(135deg, #f5ffe8 0%, #ffffff 42%, #fff6c3 100%)',
        color: '#0f3d2e',
        borderColor: '#c0e8c0',
      }}
    >
      <header className="border-b-4 pb-4" style={{ borderColor: '#006241' }}>
        <h1 className="text-4xl font-black uppercase tracking-tighter">{userData.fullName || 'TU NOMBRE'}</h1>
        <p className="text-xl font-medium" style={{ color: '#006241' }}>{userData.career || 'TU PROFESIÓN'}</p>
      </header>
      <section className="mt-8 grid grid-cols-3 gap-8">
        <div className="col-span-1 space-y-4">
          <h3 className="font-bold border-b pb-2" style={{ borderColor: '#c0e8c0' }}>CONTACTO</h3>
          <p className="text-sm">{userData.email}</p>
          <p className="text-sm">{userData.phone}</p>
        </div>
        <div className="col-span-2">
          <h3 className="font-bold border-b mb-2 pb-2" style={{ borderColor: '#c0e8c0' }}>PERFIL</h3>
          <p className="leading-relaxed">{userData.bio}</p>
        </div>
      </section>
    </div>
  );
});

export const Gafete = forwardRef<HTMLDivElement>((_, ref) => {
  const { userData } = useUserStore();
  return (
    <div
      ref={ref}
      className="w-[85mm] h-[55mm] p-5 text-white rounded-3xl shadow-2xl flex flex-col justify-between relative overflow-hidden mx-auto border"
      style={{
        background: 'linear-gradient(135deg, #006241 0%, #004d36 55%, #f4c84e 100%)',
        borderColor: '#c0e8c0',
      }}
    >
      <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}></div>
      <div>
        <h2 className="text-[10px] font-bold tracking-widest opacity-90 uppercase">{userData.university || 'UABC'}</h2>
        <p className="text-xl font-bold mt-2 leading-tight">{userData.fullName || 'TU NOMBRE'}</p>
        <p className="text-[11px] opacity-90 italic">{userData.career || 'TU CARRERA'}</p>
      </div>
      <div className="flex justify-between items-end">
        <div className="w-10 h-10 bg-white p-1 rounded-lg">
          <div className="w-full h-full rounded-sm" style={{ backgroundColor: '#003a1f' }}></div>
        </div>
        <span className="text-[8px] font-mono tracking-wider">ID: {Math.floor(Math.random() * 100000)}</span>
      </div>
    </div>
  );
});