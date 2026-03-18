/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <ErrorBoundary>
      <div className="antialiased text-slate-900">
        {isAuthenticated ? (
          <Layout />
        ) : (
          <LandingPage onLogin={() => setIsAuthenticated(true)} />
        )}
      </div>
    </ErrorBoundary>
  );
}



