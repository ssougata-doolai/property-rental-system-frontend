import React, {useState, useEffect} from 'react';
import { useHistory } from "react-router-dom";
import { Link } from 'react-router-dom';
import { makeStyles } from '@material-ui/core/styles';
import axios from 'axios';
import Stepper from '@material-ui/core/Stepper';
import Step from '@material-ui/core/Step';
import StepLabel from '@material-ui/core/StepLabel';
import StepContent from '@material-ui/core/StepContent';
import Button from '@material-ui/core/Button';
import Paper from '@material-ui/core/Paper';
import Avatar from '@material-ui/core/Avatar';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Container from '@material-ui/core/Container';
import Box from '@material-ui/core/Box';
import FormControl from '@material-ui/core/FormControl';
import OutlinedInput from '@material-ui/core/OutlinedInput';
import InputLabel from '@material-ui/core/InputLabel';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
import InputAdornment from '@material-ui/core/InputAdornment';
import IconButton from '@material-ui/core/IconButton';
import BackdropComp from '../BackdropComponent';
import SnackbarMsg from '../SnackbarComponent';
import {baseUrl} from '../../authentication/axios';

const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
    },
    paper: {
        marginTop: theme.spacing(8),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    avatar: {
        margin: theme.spacing(1),
        backgroundColor: theme.palette.success.main,
    },
    p: {
        color: theme.palette.primary.main,
    },
    button: {
        marginTop: theme.spacing(1),
        marginRight: theme.spacing(1),
    },
    actionsContainer: {
        marginBottom: theme.spacing(2),
    },
    resetContainer: {
        padding: theme.spacing(3),
    },
}));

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

function getSteps() {
    return ['Verify phone number', 'Validate OTP', 'Set password'];
}

function StepContentComp(props) {
    const width = window.innerWidth;
    const breakpoint = 620;
    const [data, setInputData] = useState({otp: '', password: '', showPassword: true});
    const [touched, setBlur] = useState({phone_number: false, otp: '', password: false});
    const [counter, setCounter] = useState(10);
    let history = useHistory();

    function redirectToLogin() {
        history.push("/login/");
      }
    const handleInputChange = (event) => {
        setInputData({...data, [event.target.name]: event.target.value});        
    }
    const handleBlur = (event) => {
        setBlur({...touched, [event.target.name]: true});
    }
    const handleClickShowPassword = () => {
        setInputData({ ...data, showPassword: !data.showPassword });
    };

    useEffect(() => {
        if(props.index === 1){
        const timer = counter > 0 && setInterval(() => setCounter(counter - 1), 1000);
        return () => clearInterval(timer);
    }}, [counter, props.index]);

    const handleSubmitForm1 = (event) => {
        event.preventDefault();
        if(errors.phone_number !== ''){
            return false;
        }            
        props.handleBackdropOpen();
        var flag;
        if(props.type === 2){
            flag = 1;
        }             
        else if(props.type === 3){
            flag = 2
        }            
        axios
            .post(baseUrl + `accounts/v2/verify-phone/`,{
                method: 'POST',
                phone_number: props.phone_number,
                flag: flag
            })
            .then((response) => {
                if(response.statusText === 'OK'){
                    console.log(response.data);
                    props.handleBackdropClose();
                    if(props.index === 0)
                        props.handleNext();
                    else
                        setCounter(10);
                    props.handleSnackbarProp(`OTP has been sent to ${response.data['phone_number']}`, null);
                    props.handleSnackbarOpen();                    
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                // console.log(JSON.parse(error.response.request.responseText)['detail']);
                var errmess = new Error(error.response.request.responseText);
                throw errmess;   
            })
            // .then((response) => {
            //     props.handleBackdropClose();
            // })
            .catch((error) => {
                props.handleSnackbarProp(String(error), null);
                props.handleSnackbarOpen();
                // console.log(error);
                console.log(typeof(error));
                for(const p in error) {
                    console.log("asdas");
                    console.log (p, error[p])
                }
                props.handleBackdropClose();
            });
    }

    const handleSubmitForm2 = (event) => {
        event.preventDefault();
        if(errors.otp !== ''){
            return false;
        }
        props.handleBackdropOpen();
        axios
            .post(baseUrl + `accounts/v2/verify-phone-otp/`,{
                method: 'POST',
                phone_number: props.phone_number,
                otp: data.otp
            })
            .then((response) => {
                if(response.statusText === 'OK'){
                    console.log(response.data);
                    props.handleBackdropClose();
                    props.handleNext();
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                // console.log(JSON.parse(error.response.request.responseText)['detail']);
                var errmess = new Error(error.response.request.responseText);
                throw errmess;   
            })
            .catch((error) => {
                props.handleSnackbarProp(String(error), null);
                props.handleSnackbarOpen();
                // console.log(error);
                for(const p in error) {
                    console.log("asdas");
                    console.log (p, error[p])
                }
                props.handleBackdropClose();
            });
    }
    const handleSubmitForm3 = (event) => {
        event.preventDefault();
        if(errors.password !== ''){
            return false;
        }
        props.handleBackdropOpen();
        axios
            .post(baseUrl + `accounts/v2/set-password/`,{
                method: 'POST',
                phone_number: props.phone_number,
                password: data.password,
                confirm_password: data.password            
            })
            .then((response) => {
                if(response.statusText === 'OK'){
                    console.log(response.data);
                    props.handleBackdropClose();
                    props.handleSnackbarProp("Account created", 6000);
                    props.handleSnackbarOpen();
                    if(props.changeToSignIn) {
                        props.changeToSignIn();                    
                    }
                    else {
                        redirectToLogin();
                        // history.push('/login/');
                        // window.location.href = '/login/';
                    }
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                // console.log(JSON.parse(error.response.request.responseText)['detail']);
                var errmess = new Error(error.response.request.responseText);
                throw errmess;   
            })
            .catch((error) => {
                props.handleSnackbarProp(String(error), null);
                props.handleSnackbarOpen();
                // console.log(error);
                for(const p in error) {
                    console.log("asdas");
                    console.log (p, error[p])
                }
                props.handleBackdropClose();
            });
    }

    var errors = {
        phone_number: '',
        otp:'',
        password: ''
    };
    const validate = (phone_number, otp, password) => {
        const reg = /^\d+$/;
        if(touched.phone_number)
            if(phone_number.length === 0)
                errors.phone_number = "This field is required";
            else if(!reg.test(phone_number))
                errors.phone_number = "Phone number only contain numbers";
            else if(phone_number.length !== 10)
                errors.phone_number = "Enter your 10 digit phone number";

        if(touched.otp){
            if(otp.length === 0){
                errors.otp = 'This field is required';
            }
            else if(!reg.test(otp))
                errors.otp = 'Invalid otp';
            else if(otp.length !== 6){
                errors.otp = 'Enter your 6 digit otp';
            }
        }

        if(touched.password){
            if(password.length === 0){
                errors.password = 'This field is required';
            }
            else if(password.length < 8){
                errors.password = 'Password must have atleast 8 characters !';
            }
        }            
    }
    validate(props.phone_number, data.otp, data.password);
    switch(props.index) {
        case 0:
            return (
                <form style={ width < breakpoint ? { width: '100%' } : { width: '360px' } } method="POST" onSubmit={handleSubmitForm1}>
                <FormControl variant="outlined" fullWidth style={{ marginTop: '10px', marginBottom: '10px' }}>
                <InputLabel htmlFor="phone_number">Phone Number</InputLabel>
                <OutlinedInput
                    variant="outlined"
                    margin="normal"
                    required
                    fullWidth
                    value={props.phone_number}
                    id="phone_number"
                    label="Mobile Number"
                    name="phone_number"
                    autoComplete="phone_number"
                    onChange={props.handlePhoneNumberChange}
                    onBlur={handleBlur}
                    error={errors.phone_number !== ''}
                />
                <p style={{ marginTop: '5px', color: 'red' }}><b>{errors.phone_number}</b></p>
                </FormControl>
                <div className={props.classes.actionsContainer}>
                    <div>
                        <Button
                            disabled={props.activeStep === 0}
                            onClick={props.handleBack}
                            className={props.classes.button}
                        >
                            Back
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            disabled={errors.phone_number !== ''}
                            // onClick={props.handleNext}
                            className={props.classes.button}
                            type="submit"
                        >
                            Send OTP
                        </Button>
                    </div>
                </div>
                </form>
            );
            case 1:
                return (
                    <form style = { width < breakpoint ? { width: '100%' } : { width: '360px' } } method="POST" onSubmit={handleSubmitForm2}>
                    <FormControl variant="outlined" fullWidth style={{ marginTop: '10px', marginBottom: '10px' }}>
                    <InputLabel htmlFor="otp">OTP</InputLabel>
                    <OutlinedInput
                        variant="outlined"
                        margin="normal"
                        required
                        fullWidth
                        id="otp"
                        label="OTP"
                        name="otp"
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        error={errors.otp !== ''}
                    />
                    <p style={{ marginTop: '5px', color: 'red' }}><b>{errors.otp}</b></p>
                    </FormControl>
                        <div className={props.classes.actionsContainer}>
                            <div>
                                <Button
                                    disabled={props.activeStep === 0}
                                    onClick={props.handleBack}
                                    className={props.classes.button}
                                >
                                    Change Phone number
                                </Button>
                                <Button
                                    disabled={counter > 0 ? true : false}
                                    color="inherit"
                                    variant="contained"
                                    onClick={handleSubmitForm1}
                                    className={props.classes.button}
                                >
                                    Resend OTP {counter > 0 ? counter : ''}
                                </Button>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    className={props.classes.button}
                                    type="submit"
                                >
                                    {props.activeStep === props.steps.length - 1 ? 'Finish' : 'Next'}
                                </Button>
                            </div>
                        </div>
                        </form>
                        
                );
            case 2:
                return (
                    <form style = { width < breakpoint ? { width: '100%' } : { width: '360px' } } method="POST" onSubmit={handleSubmitForm3}>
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
                            // invalid={errors.password === ''}
                            error={errors.password !== ''}
                        />
                        <p style={{ marginTop: '5px', color: 'red' }}><b>{errors.password}</b></p>
                        </FormControl>
                        <div className={props.classes.actionsContainer}>
                            <div>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    className={props.classes.button}
                                    type="submit"
                                >
                                    Create account
                                </Button>
                            </div>
                        </div>
                    </form>
                );
            default:
                return 'Unknown step';
    }
}

export default function SignUp(props) {
    const classes = useStyles();
    const steps = getSteps();

    const [activeStep, setActiveStep] = useState(0);
    const [phone_number, setPhoneNumber] = useState('');
    const [backdropOpen, setBackdropOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbar, setSnackbarProp] = useState({msg: '', hideDuration: null});
    
    const handlePhoneNumberChange = (event) => {
        setPhoneNumber(event.target.value);
    }
    const handleSnackbarProp = (msg, hideDuration) => {
        setSnackbarProp({...snackbar, msg: msg, hideDuration: hideDuration});
    }
    const handleBackdropOpen = () => {
        setBackdropOpen(true);
    };
    const handleBackdropClose = () => {
        setBackdropOpen(false);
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

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleReset = () => {
        setActiveStep(0);
    };

    return (
        <Container component="main" maxWidth="xs">
            <SnackbarMsg msg={snackbar.msg} autoHideDuration={snackbar.hideDuration} open={snackbarOpen} onClose={handleSnackbarClose} />
            <BackdropComp open={backdropOpen} />
            <div className={classes.paper} style={{ marginTop: '0px' }}>
            <Avatar className={classes.avatar}>
                    <LockOutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h5">
                {
                    props.type === 2
                ?
                    "Sign up"
                :
                    "Forgot password"
                }                
            </Typography>
            <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((label, index) => (
                    <Step key={label}>
                        <StepLabel><b>{label}</b></StepLabel>
                        <StepContent>
                            <Typography>
                                <StepContentComp 
                                    index={index} 
                                    activeStep={activeStep} 
                                    handleBack={handleBack} 
                                    handleNext={handleNext} 
                                    classes={classes} 
                                    steps={steps}
                                    type={props.type}
                                    phone_number={phone_number}
                                    handlePhoneNumberChange={handlePhoneNumberChange}
                                    handleBackdropOpen={handleBackdropOpen}
                                    handleBackdropClose={handleBackdropClose}
                                    handleSnackbarOpen={handleSnackbarOpen}
                                    handleSnackbarProp={handleSnackbarProp}
                                    changeToSignIn={props.changeToSignIn}
                                />
                            </Typography>                            
                        </StepContent>
                    </Step>
                ))}
            </Stepper>
            <Grid container>
                <Grid item>
                    <Link to={props.url ? props.url : '#'} variant="body2" onClick={props.changeToSignIn}>
                        {"Already have an account? Sign In"}
                    </Link>
                </Grid>
            </Grid>
            {activeStep === steps.length && (
                <Paper square elevation={0} className={classes.resetContainer}>
                    <Typography>All steps completed - you&apos;re finished</Typography>
                    <Button onClick={handleReset} className={classes.button}>
                        Reset
                    </Button>
                </Paper>
            )}
            </div>
            <Box mt={8}>
                <Copyright />
            </Box>
        </Container>
    );
}
