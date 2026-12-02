import styled from 'styled-components';

export const NotFoundWrapper = styled.div`
  width: 100vw;
  height: 100vh;
  background: ${({ theme }) => theme.colors.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const NotFoundBlock = styled.div`
  background: ${({ theme }) => theme.colors.bgPopup};
  padding: 40px;
  border-radius: 10px;
  text-align: center;
  border: 0.7px solid ${({ theme }) => theme.colors.border};

  p {
    color: ${({ theme }) => theme.colors.textMain};
    font-size: 18px;
    margin-bottom: 20px;
  }
`;

export const NotFoundTitle = styled.h1`
  font-size: 72px;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 10px;
`;

export const NotFoundBtn = styled.button`
  height: 30px;
  padding: 0 14px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  
  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;