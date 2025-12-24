import { BrowserRouter } from 'react-router-dom';
import './App.css';
import NavBar from './components/NavBar/NavBar';
import AppRouter from './Router/AppRouter';
import { useContext, useEffect, useState } from 'react';
import { Context } from './main';
import { check } from './http/userAPI';
import Spinner from './components/spinner/Spinner';
import Footer from './components/footer/Footer';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

let isRefreshing = false;
let refreshSubscribers: Array<(token: string) => void> = [];

const App = () => {
  const { userData } = useContext(Context);
  const [loading, setLoading] = useState(true);

  const onTokenRefreshed = (token: string) => {
    for(const callback of refreshSubscribers) { callback(token) }
    refreshSubscribers = [];
  };

  const addRefreshSubscriber = (callback: (token: string) => void) => {
    refreshSubscribers.push(callback);
  };

  useEffect(() => {
    const initialize = async () => {
      try {
        if (isRefreshing) {
          await new Promise((resolve) => addRefreshSubscriber(resolve));
          return;
        }

        isRefreshing = true;
        const data = await check();

        // Устанавливаем новые данные
        userData.setUser(data.user);
        userData.setIsAuth(true);
        localStorage.setItem('accessToken', data.accessToken);

        // Оповещаем всех подписчиков
        onTokenRefreshed(data.accessToken);
      } catch {
        userData.setIsAuth(false);        
        userData.setUser(null);
        localStorage.removeItem('accessToken');
      } finally {
        isRefreshing = false;
        setLoading(false);
      }
    };

    initialize();
  }, [userData]);

  if (loading) {
    return (
      <div className='spinnerContainer'>
        <Spinner />
      </div>
    );
  }

  return (
    <>
      <BrowserRouter>
        <NavBar />
        <AppRouter />
        <Footer />
      </BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
};

export default App;
