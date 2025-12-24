import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CommonStore from './store/CommonStore.tsx';
import UserStore from './store/UserStore.tsx';

interface IContext {
  userData: UserStore
  commonData: CommonStore
}
const commonStore = new CommonStore();
const userStore = new UserStore();

export const Context = createContext<IContext>({
  commonData: commonStore,
  userData: userStore
});

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <Context.Provider value={{
      commonData: commonStore,
      userData: userStore
    }}>
      <App />
    </Context.Provider>
  </StrictMode>
);
