import { createContext } from 'react';

export const ThemeContext = createContext();
// const ThemeContext = {Provider:{}, Consumer:{}}

const userAccount = {
  firstName: 'Jony',
  lastName: 'Dep',
};
export const UserAccountContext = createContext(userAccount);
// const UserAccountContext = {Provider:{value: userAccount}, Consumer:{}}
