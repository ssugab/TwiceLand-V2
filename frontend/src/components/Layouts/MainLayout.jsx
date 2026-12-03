import React from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar'
//import Footer from '../Footer'
import CandyBongCursor from '../icons/CandyBongCursor';

const MainLayout = ({ children }) => {
  return (
    <div className='bg-accent min-h-screen p-2'>
      <div className='bg-accent2 min-h-full rounded-4xl shadow-lg relative overflow-hidden'>
        <CandyBongCursor />
        <Navbar />
        <main>
          {/* Content goes here */}
          {children}
          <Outlet />
        </main>
        {/* <Footer /> */}
      </div>
    </div>
  )
}

export default MainLayout;