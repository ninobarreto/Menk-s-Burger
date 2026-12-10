import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#171514] px-6 text-center text-[#f8f4ec]">
          <h1 className="font-display text-3xl uppercase tracking-wide text-[#f5a623]">
            Menk’s Burger
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#d4cbc0]">
            Si è verificato un errore imprevisto / An unexpected error occurred.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 h-11 rounded-[3px] bg-[#f5a623] px-6 text-xs font-extrabold uppercase tracking-[0.08em] text-[#23190e] hover:bg-[#ffc34f]"
          >
            Ricarica / Reload
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
