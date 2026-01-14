import React from 'react';
import { FaRotateRight, FaTriangleExclamation, FaHouse } from 'react-icons/fa6';

const ErrorPage = ({ errorMessage = "Kutilmagan xatolik yuz berdi" }) => {
  return (
    <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center px-6">
      
      {/* Asosiy konteyner */}
      <div className="max-w-md w-full">
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-2xl shadow-slate-200/50 text-center relative overflow-hidden">
          
          {/* Bezakli fon elementi */}
          <div className="absolute top-0 left-0 w-full h-2 bg-rose-500"></div>

          {/* Xatolik ikonasi */}
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-rose-50 rounded-3xl flex items-center justify-center text-rose-500 animate-pulse">
              <FaTriangleExclamation className="w-10 h-10" />
            </div>
          </div>

          {/* Matnlar */}
          <h2 className="text-2xl font-black text-slate-800 mb-3">
            Tizimda xatolik!
          </h2>
          <p className="text-slate-500 font-medium mb-8">
            {errorMessage}. Iltimos, sahifani yangilab ko'ring yoki birozdan so'ng qaytadan urinib ko'ring.
          </p>

          {/* Tugmalar */}
          <div className="space-y-3">
            <button 
              onClick={() => window.location.reload()} 
              className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]"
            >
              <FaRotateRight className="w-4 h-4" />
              Sahifani yangilash
            </button>

            <button 
              onClick={() => window.location.href = '/'}
              className="w-full flex items-center justify-center gap-3 bg-slate-50 hover:bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold transition-all active:scale-[0.98]"
            >
              <FaHouse className="w-4 h-4 text-slate-400" />
              Bosh sahifaga qaytish
            </button>
          </div>

          {/* Texnik ma'lumot (ixtiyoriy) */}
          <div className="mt-8 pt-6 border-t border-slate-50">
            <p className="text-[10px] text-slate-300 font-mono uppercase tracking-widest">
              Error ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;