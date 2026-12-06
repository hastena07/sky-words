import styled from 'styled-components';

export const NewCardWrapper = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: ${({ theme }) => theme.colors.overlay};

  @media screen and (max-width: 660px) {
    top: 70px;
    padding: 0;
    align-items: flex-start;
  }
`;

export const NewCardBlock = styled.div`
  background-color: ${({ theme }) => theme.colors.bgPopup};
  max-width: 630px;
  width: 100%;
  padding: 40px 30px 48px;
  border-radius: 10px;
  border: 0.7px solid ${({ theme }) => theme.colors.border};
  position: relative;

  @media screen and (max-width: 660px) { border-radius: 0; }
  @media screen and (max-width: 495px) { padding: 20px 16px 32px; }
`;

export const NewCardTitle = styled.h3`
  color: ${({ theme }) => theme.colors.textMain};
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
`;

export const NewCardClose = styled.button`
  position: absolute;
  top: 20px;
  right: 30px;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 16px;
  cursor: pointer;

  &:hover { color: ${({ theme }) => theme.colors.textMain}; }
`;

export const NewCardRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  @media screen and (max-width: 660px) { display: block; }
`;

export const NewCardForm = styled.form`
  max-width: 370px;
  width: 100%;
  margin-bottom: 20px;
`;

export const NewCardBlockField = styled.div`
  display: flex;
  flex-direction: column;
`;

export const NewCardLabel = styled.label`
  color: ${({ theme }) => theme.colors.textMain};
  font-size: 14px;
  font-weight: 600;
`;

export const NewCardInput = styled.input`
  padding: 14px;
  margin: 20px 0;
  border-radius: 8px;
  border: 0.7px solid ${({ theme }) => theme.colors.borderLight};
  background: transparent;
  color: ${({ theme }) => theme.colors.textMain};
  font-size: 14px;
  outline: none;

  &::placeholder { color: ${({ theme }) => theme.colors.textMuted}; }
`;

export const NewCardArea = styled.textarea`
  margin-top: 14px;
  height: 200px;
  padding: 14px;
  border-radius: 8px;
  border: 0.7px solid ${({ theme }) => theme.colors.borderLight};
  background: transparent;
  color: ${({ theme }) => theme.colors.textMain};
  font-size: 14px;
  outline: none;
  resize: none;

  &::placeholder { color: ${({ theme }) => theme.colors.textMuted}; }
`;

export const NewCardCalendar = styled.div`
  width: 182px;
  margin-bottom: 20px;

  @media screen and (max-width: 660px) { width: 100%; }
`;

export const NewCardCreateBtn = styled.button`
  display: block;
  margin-left: auto;
  margin-top: 20px;
  width: 132px;
  height: 30px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;

  &:hover { background: ${({ theme }) => theme.colors.primaryHover}; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }

  @media screen and (max-width: 495px) {
    width: 100%;
    height: 40px;
    margin-left: 0;
  }
`;

export const NewCardError = styled.p`
  color: ${({ theme }) => theme.colors.error};
  font-size: 14px;
  margin-bottom: 10px;
`;
export const PriorityGroup = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 14px;
  flex-wrap: wrap;
`;

export const PriorityItem = styled.button`
  height: 30px;
  padding: 0 14px;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background-color: ${({ $active, $color }) => ($active ? $color : 'transparent')};
  color: ${({ $active }) => ($active ? '#fff' : '#94A6BE')};
  border: 1.5px solid ${({ $color }) => $color};
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: ${({ $active, $color }) => ($active ? $color : $color + '22')};
  }
`;