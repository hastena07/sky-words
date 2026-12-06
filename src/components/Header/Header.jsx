import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import PopUser from '../PopUser/PopUser.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import {
  HeaderBlock, HeaderBlockInner, HeaderLogo, HeaderNav,
  BtnMainNew, HeaderUser,
} from './Header.styled.js';
import { Container } from '../../App.styled.js';

export default function Header({ onNewCard, onExit, isDark, onThemeToggle }) {
  const { user } = useAuth();
  const [userOpen, setUserOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    if (!userOpen) return;
    const onDocClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setUserOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [userOpen]);

  return (
    <HeaderBlock>
      <Container>
        <HeaderBlockInner>
          <HeaderLogo>
            <Link to="/">
              <img src="/images/logo.png" alt="Skypro Kanban" />
            </Link>
          </HeaderLogo>
          <HeaderNav ref={navRef}>
            <BtnMainNew type="button" onClick={onNewCard}>
              Создать новую задачу
            </BtnMainNew>
            <HeaderUser
              type="button"
              aria-expanded={userOpen}
              aria-haspopup="menu"
              onClick={() => setUserOpen((p) => !p)}
            >
              {user?.name || 'Пользователь'}
            </HeaderUser>
            {userOpen && (
              <PopUser
                isDark={isDark}
                onThemeToggle={onThemeToggle}
                onExit={() => { setUserOpen(false); onExit(); }}
              />
            )}
          </HeaderNav>
        </HeaderBlockInner>
      </Container>
    </HeaderBlock>
  );
}