import styled from 'styled-components';

export const ColumnBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  min-height: 200px;

  @media screen and (max-width: 1200px) {
    margin-bottom: 30px;
  }
`;

export const ColumnTitle = styled.div`
  margin: 15px 0 15px 10px;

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
  display: flex;
  flex-direction: column;
  position: relative;
  flex-grow: 1;
`;

export const EmptyText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 14px;
  padding: 20px 0 20px 10px;
  border: 1px dashed ${({ theme }) => theme.colors.borderLight};
  border-radius: 10px;
  margin: 5px 5px 0 5px;
  text-align: left;
`;