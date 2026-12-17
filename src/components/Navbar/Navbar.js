import React from 'react';
import { NavLink } from 'react-router-dom';

import './Navbar.css';

const Navbar = () => (
  <nav className='navbar'>
    <ul>
      <li><NavLink to="/work">Work</NavLink></li>
      <li><NavLink to="/personal">Personal</NavLink></li>
    </ul>
  </nav>
);

export default Navbar;
