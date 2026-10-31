

import React from 'react'
import { Outlet } from 'react-router-dom'
import Nav from './Navbar/navbar'
import Header from './Header/header'
import Footer from './Footer/footer'

function Layout() {
  return (
    <div>
      <Nav />
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

export default Layout