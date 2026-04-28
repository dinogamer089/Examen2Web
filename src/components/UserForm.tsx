import React from 'react';
import { useUserStore } from '../store/useUserStore';

export const UserForm: React.FC = () => {
  const { setUserData } = useUserStore();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserData({ [name]: value });
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border-4 border-amber-400">
      <h2 className="text-2xl font-black text-emerald-950 mb-6 text-center uppercase tracking-wide border-b-2 border-slate-100 pb-4">
        Captura de Información
      </h2>
      
      <div className="flex flex-col gap-5">
        <div className="flex flex-col text-center">
          <label className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-1">Nombre Completo</label>
          <input
            name="fullName"
            type="text"
            className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition text-center"
            placeholder="Ej. John Doe"
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="flex flex-col text-center">
          <label className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-1">Carrera</label>
          <input
            name="career"
            type="text"
            className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition text-center"
            placeholder="Ej. Ingeniería en Sistemas"
            onChange={handleInputChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col text-center">
            <label className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-1">Email</label>
            <input
              name="email"
              type="email"
              className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition text-center"
              placeholder="correo@uabc.edu.mx"
              onChange={handleInputChange}
            />
          </div>
          <div className="flex flex-col text-center">
            <label className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-1">Teléfono</label>
            <input
              name="phone"
              type="text"
              className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition text-center"
              placeholder="686 123 4567"
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="flex flex-col text-center mt-2">
          <label className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-1">Bio Profesional</label>
          <textarea
            name="bio"
            className="w-full p-3 border border-slate-300 rounded-lg bg-slate-50 h-28 resize-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition"
            placeholder="Describe brevemente tu perfil profesional..."
            onChange={handleInputChange}
          />
        </div>
      </div>
    </div>
  );
};