import { Link } from 'react-router-dom';
import { NotFoundWrapper, NotFoundBlock, NotFoundTitle, NotFoundBtn } from './NotFoundPage.styled.js';

export default function NotFoundPage() {
  return (
    <NotFoundWrapper>
      <NotFoundBlock>
        <NotFoundTitle>404</NotFoundTitle>
        <p>Страница не найдена</p>
        <NotFoundBtn as={Link} to="/">Вернуться на главную</NotFoundBtn>
      </NotFoundBlock>
    </NotFoundWrapper>
  );
}