import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0% { opacity: 0.6; }
  50% { opacity: 0.3; }
  100% { opacity: 0.6; }
`;

export const SkeletonCard = styled.div`
  width: 100%;
  height: 130px;
  background-color: ${({ theme }) => theme.colors.bgCard};
  border-radius: 10px;
  margin-bottom: 10px;
  animation: ${pulse} 1.5s infinite ease-in-out;
`;

export const SkeletonTitle = styled.div`
  width: 80%;
  height: 20px;
  background-color: ${({ theme }) => theme.colors.bgInput};
  border-radius: 4px;
  margin-bottom: 15px;
  animation: ${pulse} 1.5s infinite ease-in-out;
`;