'use client';
import {Provider} from 'react-redux';
import {AppStore, createStore, preloadedState} from '../../store/store';
import { ReactNode, useRef } from 'react';
import { Bounce, ToastContainer } from 'react-toastify';

type providersProps = {
    children : ReactNode,
    preloadedState: preloadedState
}

export default function Providers({children, preloadedState}: providersProps) {

  const storeRef = useRef<null | AppStore>(null) ;

  if(!storeRef.current){
          storeRef.current = createStore(preloadedState);
  }
 
  return (
    <>
    <Provider store={storeRef.current}>
        {children}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
    </Provider>
    </>
  )
}
