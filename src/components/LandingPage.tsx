import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Building2, Users, CheckCircle2 } from 'lucide-react';

export default function LandingPage({ onLogin }: { onLogin: () => void }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Navbar */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <ShieldCheck size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">NR-01 Pro</span>
        </div>
        <button 
          onClick={onLogin}
          className="px-6 py-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          Acesso Empresa
        </button>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-widest mb-8">
          <CheckCircle2 size={14} /> Adequação NR-01 Simplificada
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-8 leading-[1.1]">
          Gestão Inteligente de <span className="text-indigo-600">Riscos Psicossociais</span>
        </h1>
        <p className="text-xl text-slate-500 mb-12 max-w-2xl leading-relaxed">
          Adequação completa à nova NR-01 com avaliações de Burnout, HSE-IT e Liderança. 
          Integração automática ao PGR com planos de ação sugeridos por IA.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button 
            onClick={onLogin}
            className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2"
          >
            Começar Agora <ArrowRight size={20} />
          </button>
          <button className="px-8 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
            Ver Demonstração
          </button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 text-left">
          {[
            { title: 'Testes Validados', desc: 'Protocolos MBI, HSE-IT e inventários de liderança prontos para uso.', icon: Building2 },
            { title: 'Painel Consolidado', desc: 'Visão clara dos riscos por departamento e nível de criticidade.', icon: LayoutDashboard },
            { title: 'Planos de Ação IA', desc: 'Sugestões automáticas de treinamentos, vídeos e atividades práticas.', icon: Users },
          ].map((f, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm">
              <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                {/* @ts-ignore */}
                <f.icon size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="p-12 text-center text-slate-400 text-sm border-t border-slate-100 mt-24">
        &copy; 2026 NR-01 Pro. Todos os direitos reservados.
      </footer>
    </div>
  );
}

// Dummy icon for mapping
function LayoutDashboard(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  );
}
