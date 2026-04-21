"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
              <span className="font-heading font-bold text-white text-2xl">AT</span>
            </div>
            <h1 className="font-heading font-bold text-2xl text-white mb-3">
              Algo salió mal
            </h1>
            <p className="font-heading text-body/60 text-sm mb-6">
              Ocurrió un error inesperado. Por favor recargá la página o contactanos directamente.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="bg-accent hover:bg-accent-hover text-white py-3 px-6 rounded-xl font-heading font-semibold transition-colors"
              >
                Recargar página
              </button>
              <a
                href="https://wa.me/5493492630909"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border text-white py-3 px-6 rounded-xl font-heading font-semibold transition-colors hover:bg-card"
              >
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
