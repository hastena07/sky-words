import AppRoutes from './components/AppRoutes/AppRoutes.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { TaskProvider } from './context/TaskContext.jsx';

export default function App({ isDark, onThemeToggle }) {
  return (
    <AuthProvider>
      <TaskProvider>
        <AppRoutes isDark={isDark} onThemeToggle={onThemeToggle} />
      </TaskProvider>
    </AuthProvider>
  );
}