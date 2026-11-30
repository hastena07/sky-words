import { useAuth } from '../../context/AuthContext.jsx';
import {
  PopUserBox, PopUserName, PopUserMail, PopUserTheme, ExitBtn, Checkbox,
} from './PopUser.styled.js';

export default function PopUser({ isDark, onThemeToggle, onExit }) {
  const { user } = useAuth();

  return (
    <PopUserBox role="menu" aria-label="Меню пользователя">
      <PopUserName>{user?.name || 'Пользователь'}</PopUserName>
      <PopUserMail>{user?.login || '—'}</PopUserMail>
      <PopUserTheme>
        <label htmlFor="theme-toggle">Темная тема</label>
        <Checkbox
          id="theme-toggle"
          type="checkbox"
          checked={!!isDark}
          onChange={(e) => onThemeToggle?.(e.target.checked)}
        />
      </PopUserTheme>
      <ExitBtn type="button" onClick={onExit}>Выйти</ExitBtn>
    </PopUserBox>
  );
}