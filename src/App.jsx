import AppRoutes from './components/AppRoutes/AppRoutes.jsx';

export default function App({ isDark, onThemeToggle }) {
  return <AppRoutes isDark={isDark} onThemeToggle={onThemeToggle} />;
}