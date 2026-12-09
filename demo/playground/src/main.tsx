import * as React from 'react';
import { createRoot } from 'react-dom/client';
import '../../../tokens/tokens.css';
import './playground.css';
import { App } from './App.tsx';

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
