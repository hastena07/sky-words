import {
  LoginWrap, LoginBlock, LoginTitle, LoginForm,
  LoginInput, LoginBtn, LoginGroup,
} from '../LoginPage/LoginPage.styled.js';
import styled from 'styled-components';

export {
  LoginWrap as RegisterWrap,
  LoginBlock as RegisterBlock,
  LoginTitle as RegisterTitle,
  LoginForm as RegisterForm,
  LoginInput as RegisterInput,
  LoginBtn as RegisterBtn,
  LoginGroup as RegisterGroup,
};

export const RegisterError = styled.p`
  color: ${({ theme }) => theme.colors.error};
  font-size: 14px;
  margin-bottom: 8px;
  text-align: center;
`;