import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import EstrellaCar from './ESTRELLACar.tsx'
import Admin from './Admin.tsx'
import LuxuryCollection from './LuxuryCollection.tsx'

const path = window.location.pathname;

const App = () => {
  if (path === '/admin') return <Admin />;
  if (path === '/luxury') return <LuxuryCollection />;
  return <EstrellaCar />;
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
