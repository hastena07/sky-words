import styled from 'styled-components';

export const MainBlock = styled.main`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.bgMain};

  @media screen and (max-width: 1200px) { padding: 40px 0 64px; }
`;

export const MainContent = styled.div`
  width: 100%;
  display: flex;
  padding: 25px 0 49px;

  @media screen and (max-width: 1200px) {
    display: block;
    padding: 0;
  }
`;
export const PriorityLegend = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 0 10px;
  margin-top: 10px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};

  span { display: inline-flex; align-items: center; gap: 6px; }

  i {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 2px;
  }
`;