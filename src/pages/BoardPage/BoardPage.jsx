import { useEffect } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import Header from '../../components/Header/Header.jsx';
import Main from '../../components/Main/Main.jsx';
import { useTasks } from '../../context/TaskContext.jsx';
import { Wrapper } from '../../App.styled.js';
import { BoardError, RetryBtn } from './BoardPage.styled.js';

export default function BoardPage({ isDark, onThemeToggle }) {
  const { tasks, isLoading, error, loadTasks } = useTasks();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') return;
    loadTasks().catch(() => {});
    
  }, [location.pathname]);

  return (
    <Wrapper>
      <Header
        onNewCard={() => navigate('/new')}
        onExit={() => navigate('/exit')}
        isDark={isDark}
        onThemeToggle={onThemeToggle}
      />
      {error ? (
        <BoardError>
          <p>{error}</p>
          <RetryBtn type="button" onClick={() => loadTasks().catch(() => {})}>
            Повторить
          </RetryBtn>
        </BoardError>
      ) : (
        <Main
          tasks={tasks}
          isLoading={isLoading}
          onCardClick={(task) => navigate(`/card/${task._id}`)}
        />
      )}
      <Outlet />
    </Wrapper>
  );
}