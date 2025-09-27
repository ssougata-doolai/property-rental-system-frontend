import React, { useEffect, useState  } from 'react';
import { useLocation } from 'react-router-dom';
import {  
    Modal, ModalHeader, ModalBody,
    Navbar, 
    NavbarBrand, 
    Nav, 
    NavItem,
    Button } from 'reactstrap';
import Sidebar from './SidebarComponent';
import SignIn from './accounts/LoginComponent';
import SignUp from './accounts/RegistrationComponent';
import Link from '@material-ui/core/Link';
import axiosInstance, { checkLogin } from '../authentication/axios';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';

function SimpleMenu() {
    const history = useHistory();
    const [anchorEl, setAnchorEl] = React.useState(null);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        axiosInstance.defaults.headers['Authorization'] = null;
        history.push('/login/');
    }

    return (
        <div>
            <Button outline aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick}>
                Open Menu
            </Button>
            <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
            >
                <MenuItem onClick={handleClose}>Profile</MenuItem>
                <MenuItem onClick={handleClose}>My account</MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
        </div>
    );
}

function Header() {
    const [isModalOpen, setModal] = useState(false);
    const [formType, setModelValue] = useState(1);
    const [loggedIn, setLoggedIn] = useState(false);

    let location = useLocation();
    function toggleModal() {
        setModal(!isModalOpen);
    }
    function changeToSignIn() {
        setModelValue(1);
    }
    function changeToSignUp() {
        setModelValue(2);
    }
    function changeToForgot() {
        setModelValue(3);
    }
    useEffect(() => {
        setLoggedIn(checkLogin());
    });

    return (
        <React.Fragment>
            <Sidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} />
            <Navbar color="light" light expand="md" sticky="top">
                <div className="container">                            
                    <NavbarBrand className="mr-auto" href="/">
                        <img src="/assets/images/logo.gif" style={{backgroundColor: "white"}} height="40" width="90" alt="Apka room" />
                    </NavbarBrand> 
                    {
                        loggedIn === false 
                        ?                   
                        <Nav className="ml-auto" navbar>
                            <NavItem>
                                <Button outline onClick={toggleModal} disabled={location.pathname === '/login/' || location.pathname === '/register/' || location.pathname === '/forgot/' ? true : false}>
                                    <Link to="/#SignIn"><span className="fa fa-sign-in fa-lg"></span> Login / Register</Link>
                                </Button>
                            </NavItem>
                        </Nav>              
                        :
                        <SimpleMenu />
                    }        
                </div>
            </Navbar>
            <Modal isOpen={isModalOpen} onToggle={toggleModal}>
                <ModalHeader toggle={toggleModal} style={{ textAlign: 'right' }} />
                <ModalBody>
                    {formType === 1
                    ?
                        <SignIn changeToSignUp={changeToSignUp} changeToForgot={changeToForgot} toggleModal={toggleModal} />
                    :
                    formType === 2 
                    ?
                        <SignUp changeToSignIn={changeToSignIn} type={2} />
                    :   
                        <SignUp changeToSignIn={changeToSignIn} type={3} />
                    }   
                </ModalBody>
            </Modal>             
        </React.Fragment>
    );
}

// Navbar.propTypes = {
//     fixed: PropTypes.string,
// }

export default Header;
