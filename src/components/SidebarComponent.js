import React, { useEffect, useState } from 'react';
import { slide as Menu } from 'react-burger-menu';
import { NavLink } from 'react-router-dom';
import Divider from '@material-ui/core/Divider';
import PermIdentityIcon from '@material-ui/icons/PermIdentity';
import { checkLogin } from '../authentication/axios';

function Sidebar() {
    const [loggedIn, setLoggedIn] = useState(false);

    useEffect(() => {
        setLoggedIn(checkLogin());
    })
    
    return(
        <div id="navbarButton">
        <Menu>
            <NavLink className="menu-item" to="/">
                <PermIdentityIcon /> <h4><b>Hello, { loggedIn ? 'User' : 'Unkonwn' }</b></h4>
            </NavLink>
            <Divider style={{background: 'white', marginBottom: '3%'}} />
            <NavLink className="menu-item" to="/">
                <span className="fa fa-home"></span> Home
            </NavLink>
            <NavLink className="menu-item" to="/add-pg-mess/">
                <i class="fa fa-plus"></i> Post your property
            </NavLink>
            {
            loggedIn ?
                <NavLink className="menu-item" to="/my-mess-list/">
                <i class="fa fa-plus"></i> My properties
                </NavLink>
            :
                <>
                    <NavLink className="menu-item" to="/login/">
                    <i class="fa fa-sign-in"></i> Login
                    </NavLink>
                    <NavLink className="menu-item" to="/register/">
                        <i class="fa fa-user-plus"></i> Register
                    </NavLink>
                </>
            }       
            <Divider style={{background: 'white', height: '3px', marginBlockEnd: '5%'}} />            
            <NavLink className="menu-item" to="/contactus/">
                <i class="fa fa-address-card"></i> Contact Us
            </NavLink>
            <NavLink className="menu-item" to="/blogs/">
                <i class="fa fa-th-list"></i> Blogs
            </NavLink>
        </Menu>
        </div>
    );
}

export default Sidebar;