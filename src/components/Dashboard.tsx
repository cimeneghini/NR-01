import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  AlertTriangle, CheckCircle, TrendingUp, Users, 
  FileText, PlayCircle, BookOpen, Activity
} from 'lucide-react';

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#7c3aed'];

const mockData = {
  riskDistribution: [
    { name: 'Baixo', value: 45 },
    { name: 'Médio', value: 30 },
    { name: 'Alto', value: 15 },
    { name: 'Crítico', value: 10 },
  ],
  departmentRisks: [
    { name: 'RH', burnout: 20, hse: 30, leadership: 15 },
    { name: 'TI', burnout: 45, hse: 25, leadership: 20 },
    { name: 'Vendas', burnout: 35, hse: 40, leadership: 30 },
    { name: 'Operações', burnout: 25, hse: 50, leadership: 25 },
  ]
};

export default function Dashboard() {
  return (
    <div className="p-6 space-y-8 bg-[#f8fafc] min-h-screen">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Painel de Gestão NR-01</h1>
          <p className="text-slate-500">Levantamento consolidado de riscos psicossociais</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2">
            <FileText size={18} /> Exportar PGR
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2">
            <Activity size={18} /> Novo Teste
          </button>
        </div>
      </header>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Colaboradores', value: '124', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Testes Realizados', value: '89', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Risco Médio', value: 'Médio', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Ações Pendentes', value: '12', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`${kpi.bg} p-3 rounded-xl`}>
              <kpi.icon className={kpi.color} size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{kpi.label}</p>
              <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-semibold mb-6">Distribuição de Risco Geral</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockData.riskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockData.riskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h2 className="text-lg font-semibold mb-6">Risco por Departamento</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData.departmentRisks}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="burnout" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Burnout" />
                <Bar dataKey="hse" fill="#10b981" radius={[4, 4, 0, 0]} name="HSE-IT" />
                <Bar dataKey="leadership" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Liderança" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* NR-01 Regulations Section */}
      <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
            <BookOpen size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Normas NR-01 e PGR</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800">Diretrizes Principais</h3>
            <ul className="space-y-3">
              {[
                'Gerenciamento de Riscos Ocupacionais (GRO)',
                'Programa de Gerenciamento de Riscos (PGR)',
                'Identificação de Perigos e Avaliação de Riscos',
                'Medidas de Prevenção e Controle'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <CheckCircle size={16} className="text-emerald-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl">
            <h3 className="font-bold text-slate-800 mb-2 text-sm uppercase tracking-wider">Status de Conformidade</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-2 flex-1 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[75%]" />
              </div>
              <span className="text-sm font-bold text-emerald-600">75%</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Sua empresa está em conformidade parcial. Complete as avaliações de liderança para atingir 100% de adequação ao PGR.
            </p>
          </div>
        </div>
      </section>

      {/* Action Plan Suggestions */}

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Plano de Ação Sugerido (IA)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              title: 'Gestão de Estresse em TI', 
              desc: 'Identificado alto nível de burnout no setor de tecnologia.',
              actions: ['Workshop de Mindfulness', 'Revisão de Carga Horária'],
              type: 'video',
              icon: PlayCircle
            },
            { 
              title: 'Liderança Humanizada', 
              desc: 'Baixa pontuação em suporte de liderança no setor de Vendas.',
              actions: ['Treinamento de Feedback', 'Mentoria Individual'],
              type: 'book',
              icon: BookOpen
            },
            { 
              title: 'Ergonomia Cognitiva', 
              desc: 'Melhoria do ambiente de trabalho para foco e concentração.',
              actions: ['Pausas Ativas', 'Organização de Fluxo'],
              type: 'exercise',
              icon: Activity
            }
          ].map((plan, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                  <plan.icon size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded">Sugestão IA</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{plan.title}</h3>
              <p className="text-sm text-slate-500 mb-4">{plan.desc}</p>
              <ul className="space-y-2 mb-6">
                {plan.actions.map((action, j) => (
                  <li key={j} className="text-xs flex items-center gap-2 text-slate-600">
                    <div className="w-1 h-1 bg-indigo-400 rounded-full" /> {action}
                  </li>
                ))}
              </ul>
              <button className="w-full py-2 text-sm font-semibold text-indigo-600 border border-indigo-100 rounded-lg hover:bg-indigo-50 transition-colors">
                Ver Conteúdo Online
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
