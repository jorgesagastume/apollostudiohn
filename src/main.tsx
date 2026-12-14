import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {LocaleProvider} from './context/LocaleContext';
import {ThemeProvider} from './context/ThemeContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </ThemeProvider>
);
