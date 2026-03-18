import React, { useState } from 'react';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  ClipboardList, 
  Users, 
  Settings,
  LogOut,
  Menu,
  X,
  Plus,
  ArrowRight
} from 'lucide-react';
import Dashboard from './Dashboard';
import AssessmentForm from './AssessmentForm';

export default function Layout() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(null);

  const menuItems = [
    { id: 'dashboard', label: 'Painel Principal', icon: LayoutDashboard },
    { id: 'assessments', label: 'Avaliações', icon: ClipboardList },
    { id: 'employees', label: 'Colaboradores', icon: Users },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  const handleAssessmentComplete = (results: any) => {
    console.log('Assessment complete:', results);
    setSelectedAssessment(null);
    setActiveTab('dashboard');
  };

  return (
    <div className="flex h-screen bg-[#f8fafc]">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out
        lg:relative lg:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <ShieldCheck size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">NR-01 Pro</span>
        </div>

        <nav className="mt-6 px-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSelectedAssessment(null);
                setIsMobileMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                ${activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-600' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-500 hover:text-red-600 transition-colors">
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Mobile Header */}
        <div className="lg:hidden p-4 flex items-center justify-between bg-white border-bottom border-slate-200 sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-indigo-600" size={24} />
            <span className="font-bold">NR-01 Pro</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <div className="max-w-7xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          
          {activeTab === 'assessments' && !selectedAssessment && (
            <div className="p-8 space-y-8">
              <header>
                <h1 className="text-3xl font-bold text-slate-900">Avaliações Disponíveis</h1>
                <p className="text-slate-500">Selecione um teste para iniciar o levantamento de riscos.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 'burnout', title: 'Burnout (MBI)', desc: 'Avalia esgotamento emocional e despersonalização.', color: 'bg-red-50 text-red-600' },
                  { id: 'hse-it', title: 'HSE-IT', desc: 'Saúde, segurança e ambiente organizacional.', color: 'bg-emerald-50 text-emerald-600' },
                  { id: 'leadership', title: 'Liderança', desc: 'Percepção sobre gestão e suporte organizacional.', color: 'bg-amber-50 text-amber-600' },
                ].map((test) => (
                  <button
                    key={test.id}
                    onClick={() => setSelectedAssessment(test.id)}
                    className="group bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left"
                  >
                    <div className={`${test.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-6`}>
                      <Plus size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{test.title}</h3>
                    <p className="text-sm text-slate-500 mb-8 leading-relaxed">{test.desc}</p>
                    <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                      Iniciar Teste <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'assessments' && selectedAssessment && (
            <div className="p-8">
              <AssessmentForm 
                type={selectedAssessment as any} 
                onComplete={handleAssessmentComplete} 
              />
            </div>
          )}

          {activeTab !== 'dashboard' && activeTab !== 'assessments' && (
            <div className="p-12 flex flex-col items-center justify-center text-slate-400">
              <ClipboardList size={64} strokeWidth={1} className="mb-4" />
              <p className="text-lg">Módulo em desenvolvimento</p>
              <p className="text-sm">Esta funcionalidade estará disponível em breve.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

