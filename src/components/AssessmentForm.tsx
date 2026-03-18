import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  ChevronRight, 
  ChevronLeft,
  Info
} from 'lucide-react';

const assessments = {
  burnout: {
    title: 'Avaliação de Burnout (MBI)',
    questions: [
      'Sinto-me emocionalmente esgotado pelo meu trabalho.',
      'Sinto-me cansado quando me levanto de manhã e tenho que encarar outro dia de trabalho.',
      'Sinto que trato alguns colegas como se fossem objetos impessoais.',
      'Trabalhar com pessoas o dia todo é realmente um esforço para mim.'
    ]
  },
  'hse-it': {
    title: 'HSE-IT (Saúde, Segurança e Ambiente)',
    questions: [
      'Tenho clareza sobre o que é esperado de mim no trabalho.',
      'Posso decidir quando fazer uma pausa.',
      'Recebo o apoio que preciso dos meus colegas.',
      'Sou alvo de comportamentos inaceitáveis, como bullying.'
    ]
  },
  leadership: {
    title: 'Inventário de Liderança',
    questions: [
      'Meu gestor fornece feedback construtivo regularmente.',
      'Sinto que minha liderança se preocupa com meu bem-estar.',
      'As decisões são tomadas de forma transparente.',
      'Tenho autonomia para realizar minhas tarefas.'
    ]
  }
};

export default function AssessmentForm({ type, onComplete }: { type: keyof typeof assessments, onComplete: (results: any) => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const assessment = assessments[type];

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = value;
    setAnswers(newAnswers);
    
    if (currentStep < assessment.questions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const isComplete = answers.length === assessment.questions.length && answers.every(a => a !== undefined);

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
          <ClipboardCheck size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{assessment.title}</h2>
          <p className="text-slate-500">Passo {currentStep + 1} de {assessment.questions.length}</p>
        </div>
      </div>

      <div className="mb-12">
        <h3 className="text-xl font-medium text-slate-800 leading-relaxed min-h-[80px]">
          {assessment.questions[currentStep]}
        </h3>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-12">
        {[1, 2, 3, 4, 5].map((val) => (
          <button
            key={val}
            onClick={() => handleAnswer(val)}
            className={`
              h-16 rounded-2xl font-bold text-lg transition-all
              ${answers[currentStep] === val 
                ? 'bg-indigo-600 text-white scale-105 shadow-lg shadow-indigo-200' 
                : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}
            `}
          >
            {val}
          </button>
        ))}
      </div>

      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-12">
        <span>Discordo Totalmente</span>
        <span>Concordo Totalmente</span>
      </div>

      <div className="flex justify-between items-center">
        <button 
          disabled={currentStep === 0}
          onClick={() => setCurrentStep(currentStep - 1)}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-600 disabled:opacity-30 transition-colors"
        >
          <ChevronLeft size={20} /> Anterior
        </button>

        {isComplete && (
          <button 
            onClick={() => onComplete(answers)}
            className="px-8 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
          >
            Finalizar Avaliação
          </button>
        )}

        <div className="flex gap-1">
          {assessment.questions.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all ${i === currentStep ? 'w-6 bg-indigo-600' : 'w-1.5 bg-slate-200'}`} 
            />
          ))}
        </div>
      </div>

      <div className="mt-12 p-4 bg-blue-50 rounded-2xl flex gap-3 items-start">
        <Info className="text-blue-600 shrink-0" size={20} />
        <p className="text-xs text-blue-700 leading-relaxed">
          Suas respostas são confidenciais e serão utilizadas apenas para o levantamento consolidado de riscos da empresa, conforme as diretrizes da NR-01.
        </p>
      </div>
    </div>
  );
}
