import * as React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center">
            <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center text-red-600 mx-auto mb-6">
              <AlertTriangle size={32} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-4">Ops! Algo deu errado.</h1>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Ocorreu um erro inesperado na aplicação. Por favor, tente recarregar a página.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw size={20} /> Recarregar Página
            </button>
            {this.state.error && (
              <div className="mt-8 p-4 bg-slate-50 rounded-xl text-left">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Detalhes do Erro</p>
                <code className="text-xs text-red-500 break-all">{this.state.error.message}</code>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
