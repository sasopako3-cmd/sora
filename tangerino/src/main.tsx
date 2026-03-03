import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TangerinoCars from './TangerinoCars.tsx'
import Admin from './Admin.tsx'
import LuxuryCollection from './LuxuryCollection.tsx'

const path = window.location.pathname;

const App = () => {
  if (path === '/admin') return <Admin />;
  if (path === '/luxury') return <LuxuryCollection />;
  return <TangerinoCars />;
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
