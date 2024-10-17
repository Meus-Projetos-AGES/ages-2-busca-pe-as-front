import React from 'react';
import { Outlet } from 'react-router-dom';
import IconMenu from '../components/MecanicFooter';

const LayoutMecanico: React.FC = () => {
  return (
    <main className='font-poppins overflow-hidden h-screen'>
      <div style={{ height: `calc(100vh - 66px)` }}>
        <Outlet />
      </div>
      <IconMenu />
    </main>
  );
};

export default LayoutMecanico;