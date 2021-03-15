import React, { useState } from 'react';
import {Link} from 'react-router-dom';
import axiosInstance from '../../authentication/axios';
import axios from 'axios';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CssBaseline from '@material-ui/core/CssBaseline';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import Grid from '@material-ui/core/Grid';
import Box from '@material-ui/core/Box';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import Container from '@material-ui/core/Container';
import FormControl from '@material-ui/core/FormControl';
import SnackbarMsg from '../SnackbarComponent';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
import InputAdornment from '@material-ui/core/InputAdornment';
import IconButton from '@material-ui/core/IconButton';
import OutlinedInput from '@material-ui/core/OutlinedInput';
import InputLabel from '@material-ui/core/InputLabel';
import BackdropComp from '../BackdropComponent';
import {baseUrl} from '../../authentication/axios';

function Copyright() {
    return (
        <Typography variant="body2" color="textSecondary" align="center">
            {'Copyright © '}
            <Link color="inherit" href="https://apkaroom.com/">
                ApkaRoom
        </Link>{' '}
            {new Date().getFullYear()}
            {'.'}
        </Typography>
    );
}

const useStyles = makeStyles((theme) => ({
    paper: {
        marginTop: theme.spacing(8),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    avatar: {
        margin: theme.spacing(1),
        backgroundColor: theme.palette.secondary.main,
    },
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    submit: {
        margin: theme.spacing(3, 0, 2),
    },
    backdrop: {
        zIndex: theme.zIndex.drawer + 1,
        color: '#fff',
    },
}));

function SignIn(props) {
    const classes = useStyles();
    const [data, setInputData] = useState({phone_number: '', password: '', showPassword: false});
    const [touched, setBlur] = useState({phone_number: false, password: false});
    const [open, setOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMsg, setSnackbarMsg] = useState('');

    const handleInputChange = (event) => {
        setInputData({...data, [event.target.name]: event.target.value});        
    }
    const handleBlur = (event) => {
        setBlur({...touched, [event.target.name]: true});
    }
    const handleSnackbarMsg = (msg) => {
        setSnackbarMsg(msg);
    }
    const handleOpen = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };
    const handleSnackbarOpen = () => {
        setSnackbarOpen(true);
    };
    const handleSnackbarClose = (event, reason) => {
        if (reason === 'clickaway') {
          return;
        }
        setSnackbarOpen(false);
    };
    const handleClickShowPassword = () => {
        setInputData({ ...data, showPassword: !data.showPassword });
    };
    const validate = (phone_number, password) => {
        const reg = /^\d+$/;
        if(touched.phone_number)
            if(phone_number.length === 0)
                errors.phone_number = "This field is required";
            else if(!reg.test(phone_number))
                errors.phone_number = "Phone number only contain numbers";
            else if(phone_number.length !== 10)
                errors.phone_number = "Enter your 10 digit phone number";

        if(touched.password && password.length === 0)
            errors.password = 'This field is required';
        // return errors;
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        if(errors.phone_number !== '' || errors.password !== '')
            return false;
        handleOpen();
        axios
            .post(`${baseUrl}token/`, {
                method: 'POST',
                phone_number: data.phone_number,
                password: data.password
            })
            .then((response) => {  
                if(response.statusText === 'OK'){
                    return response;
                }
                else {
                    console.log("response");
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                // var keys = Object.keys(error);
                // console.log(keys);
                // console.log(error.message);
                // console.log(error.request.response);
                if(error.request.response) {
                    var errmess = new Error(error.request.response);
                }                    
                else {
                    var errmess = new Error(error.message);
                }
                throw errmess;   
            })
            .then((response) => {
                localStorage.setItem('access_token', response.data.access);
                localStorage.setItem('refresh_token', response.data.refresh);
                axiosInstance.defaults.headers['Authorization'] = 'Bearer ' + localStorage.getItem('access_token');
                handleClose();   
                handleSnackbarMsg("Login Seccessful");
                handleSnackbarOpen();
                if(props.toggleModal)
                    props.toggleModal();
                if(props.history) {
                    if(props.history.location.pathname === '/login/' || props.history.location.pathname === '/register/')
                        props.history.push('/');
                    else
                        props.history.goBack();
                }             
            })
            .catch((error) => {
                handleSnackbarMsg(String(error));
                handleSnackbarOpen();
                handleClose();
            });
    }

    // useEffect(() => {
    // }, [])
    var errors = {
        phone_number: '',
        password: ''
    };
    validate(data.phone_number, data.password);


    return (
        <Container component="main" maxWidth="xs">
            <SnackbarMsg msg={snackbarMsg} open={snackbarOpen} onClose={handleSnackbarClose} />
            <BackdropComp open={open} />
            <CssBaseline />
            <div className={classes.paper} style={{ marginTop: '0px' }}>
                <Avatar className={classes.avatar}>
                    <LockOutlinedIcon />
                </Avatar>
                <Typography component="h1" variant="h5">
                    Sign in
                </Typography>
                <form className={classes.form} onSubmit={handleSubmit} method="POST"> 
                    <FormControl variant="outlined" fullWidth style={{ marginTop: '10px', marginBottom: '10px' }}>
                    <InputLabel htmlFor="phone_number">Phone Number</InputLabel>
                    <OutlinedInput 
                        variant="outlined"
                        margin="normal"  
                        required                      
                        fullWidth
                        id="phone_number"
                        label="Mobile Number"
                        name="phone_number"
                        autoComplete="phone_number"
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.phone_number !== ''}
                    />
                    <p style={{ marginTop: '5px', color: 'red' }}><b>{errors.phone_number}</b></p>
                    </FormControl>
                    <FormControl variant="outlined" fullWidth style={{ marginTop: '10px', marginBottom: '10px' }}>
                    <InputLabel htmlFor="password">Password</InputLabel>
                    <OutlinedInput
                        variant="outlined"
                        margin="normal"
                        required
                        fullWidth
                        name="password"
                        label="Password"
                        id="password"                        
                        autoComplete="current-password"
                        type={data.showPassword ? 'text' : 'password'}
                        value={data.password}
                        endAdornment={
                        <InputAdornment position="end">
                            <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickShowPassword}
                            // onMouseDown={handleMouseDownPassword}
                            edge="end"
                            >
                            {data.showPassword ? <Visibility /> : <VisibilityOff />}
                            </IconButton>
                        </InputAdornment>
                        }
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        invalid={errors.password === ''}
                        error={errors.password !== ''}
                    />
                    <p style={{ marginTop: '5px', color: 'red' }}><b>{errors.password}</b></p>
                    </FormControl>
                    <FormControlLabel
                        control={<Checkbox value="remember" color="primary" />}
                        label="Remember me"
                    />
                    <Button                        
                        type="submit"
                        fullWidth
                        variant="contained"
                        color="primary"
                        className={classes.submit}
                        disabled={errors.phone_number !== '' || errors.password !== ''}
                    >
                        Sign In
                    </Button>
                    <Grid container>
                        <Grid item xs>
                            <Link to={ props.history ? '/forgot-password/' :  '#' } variant="body2" onClick={props.changeToForgot}>
                                Forgot password?
                            </Link>
                        </Grid>
                        <Grid item>
                            <Link to={ props.history ? '/register/' :  '#' } variant="body2" onClick={props.changeToSignUp}>
                                {"Don't have an account? Sign Up"}
                            </Link>
                        </Grid>
                    </Grid>
                </form>
            </div>
            <Box mt={8}>
                <Copyright />
            </Box>
        </Container>
    );
}

export default SignIn;