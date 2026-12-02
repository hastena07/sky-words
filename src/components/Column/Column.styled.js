import styled from 'styled-components';

export const ColumnBlock = styled.div`
  width: 100%;
  padding: 0 10px;

  @media screen and (max-width: 1200px) { margin-bottom: 30px; }
`;

export const ColumnTitle = styled.div`
  margin: 15px 0;

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 14px;
    font-weight: 600;
    line-height: 1;
    text-transform: uppercase;
  }
`;

export const Cards = styled.div`
  width: 100%;
  display: block;
  position: relative;
  min-height: 100px;
`;

export const EmptyText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 14px;
  text-align: center;
  padding: 20px 0;
`;