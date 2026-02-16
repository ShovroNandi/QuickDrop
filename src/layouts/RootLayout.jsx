import React from 'react'
import { Outlet } from 'react-router-dom';
import Navbar from '../pages/shared/Navbar/Navbar';
import Footer from '../pages/shared/Footer/Footer';

const RootLayout = () => {
  return (
    <div>
      <Navbar> </Navbar>
      <Footer></Footer>
      <Outlet> </Outlet>
    </div>
  )
}

export default RootLayout