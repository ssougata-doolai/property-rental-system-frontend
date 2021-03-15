import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import TextField from '@material-ui/core/TextField';
import { Button } from 'reactstrap';
import { makeStyles } from '@material-ui/core/styles';
import axios from 'axios';
import axiosInstance from '../../authentication/axios';
import CircularProgress from '@material-ui/core/CircularProgress';
import {baseUrl} from '../../authentication/axios';

const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiTextField-root': {
            margin: theme.spacing(1),
            // width: 200,
        },
    },
    actionsContainer: {
        marginBottom: theme.spacing(2),
        paddingLeft: '2%'
    },
    button: {
        marginTop: theme.spacing(1),
        marginRight: theme.spacing(1),
    },
}));

function MessAddressForm(props) {
    const classes = useStyles();
    const history = useHistory();
    // const [firstTime, setFirstTime] = useState(true);
    const [next, setNext] = useState(false);
    const [isLoading, setLoading] = useState(true);
    const [isSubmitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState(null);
    const [data, setInputData] = useState({
        zip_code: '',
        area: '',
        city: '',
        state: '',
        street: '',
        landmark: '',
        location: ''
    })
    const [touched, setBlur] = useState({zip_code: false, area: false, street: false, landmark: false});
    const [backdropOpen, setBackdropOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbar, setSnackbarProp] = useState({msg: '', hideDuration: null});

    const handleInputChange = (event) => {
        setInputData({...data, [event.target.name]: event.target.value});
    }
    const handleBlur = (event) => {
        setBlur({...touched, [event.target.name]: true});
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitting(true);
        axiosInstance
            .post(`${baseUrl}mess/create/address/${props.mess_id}/`, data)
            .then((response) => {
                if(response.statusText === 'OK'){
                    setSubmitting(false);
                    setNext(true);
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                var errmess = new Error(error.request.response);
                throw errmess;   
            })
            .catch((error) => {
                setSubmitting(false);
                setNext(false);
                console.log(error);
                // handleSnackbarMsg(String(error));
                // handleSnackbarOpen();
                // handleClose();
            });
    }
    useEffect(() =>{
        if(isLoading){
        axiosInstance
            .get(`${baseUrl}mess/create/address/${props.mess_id}/`)
            .then((response) =>{
                if(response.statusText === 'OK'){
                    return response.data;
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                var errmess = new Error(error.request.response);
                throw errmess;   
            })
            .then((address) =>{
                if(address.response){

                }
                else{
                    setInputData({
                        ...data, 
                        street: address.street, 
                        landmark: address.landmark,
                        area: address.area,
                        city: address.city,
                        state: address.state,
                        zip_code: address.zip_code
                    });
                    setNext(true);
                }                
                setLoading(false);
            })
            .catch((error) => {
                if(error.message === '401'){
                    history.push('/login/');
                }
                setErrors(error.message);
                setNext(false);
                // handleSnackbarMsg(String(error));
                // handleSnackbarOpen();
                // handleClose();
            });
        }
        if(data.zip_code.length === 6){
        axios
            .get(`https://geocode.search.hereapi.com/v1/geocode?apiKey=RRO3xDMYgcRIsxRH3ypqkM_3I7GEnBregNOGyxV0OPI&q=${data.zip_code} india`)
            .then((response) =>{
                if(response.statusText === 'OK'){
                    return Object.values(response.data)[0];
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                var errmess = new Error(error.request.response);
                throw errmess;   
            })
            .then((address) =>{
                if(address[0].title === "India"){
                    setInputData({...data, city: '', state: ''})
                    var error = new Error('Invalid zip');
                    throw error;
                }
                if(address[0].address.city){
                    setInputData({...data, city: address[0].address.city, state: address[0].address.state})
                }
                else {
                    setInputData({...data, city: address[0].address.county, state: address[0].address.state})
                }
            })
            .catch((error) => {
                console.log(error);
                // handleSnackbarMsg(String(error));
                // handleSnackbarOpen();
                // handleClose();
            });
        }
    }, [data.zip_code]);

    var validationErrors = {
        street: '',
        landmark: '',
        area: '',
        zip_code: ''
    }
    const validate = (street, landmark, area, zip_code) => {
        const reg = /^\d+$/;
        if(touched.zip_code)
            if(zip_code.length === 0)
                validationErrors.zip_code = "This field is required";
            else if(!reg.test(zip_code))
                validationErrors.zip_code = "This field only contains numbers";
            else if(zip_code.length !== 6)
                validationErrors.zip_code = "Enter your 6 digit zip code";
        if(touched.street)
            if(street.length === 0)
                validationErrors.street = 'This field is required';
            else if(reg.test(street))
                validationErrors.street = 'This can not contains only number';
        if(touched.area)
            if(area.length === 0)
                validationErrors.area = 'This field is required';
            else if(reg.test(area))
                validationErrors.area = 'This can not contains only number'; 
        if(touched.landmark)
            if(landmark.length !== 0 && reg.test(landmark))
                validationErrors.landmark = 'This can not contains only number';               
        // return errors;
    }
    validate(data.street, data.landmark, data.area, data.zip_code);

    if(isLoading) {
        return(<div >Loading...</div>);
    }
    else if(errors !== null) {
        return(
            <div>{errors}</div>
        );
    }
    else {
        return (
            <div className="container">
            <form className={classes.root} onSubmit={handleSubmit} style={{paddingLeft: '5%'}}>
                <div className="row">
                    <div className="col col-md-6">
                        <TextField
                            id="zip_code"
                            name="zip_code"
                            label="Zip Code"
                            fullWidth
                            required
                            variant="outlined"
                            value={data.zip_code}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            error={validationErrors.zip_code === '' ? false : true}
                            helperText={validationErrors.zip_code}
                        />
                    </div>
                    <div className="col">   
                        <TextField
                            id="area"
                            name="area"
                            label="Area"
                            fullWidth
                            required
                            variant="outlined"
                            value={data.area}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            error={validationErrors.area === '' ? false : true}
                            helperText={validationErrors.area}
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-6">
                        <TextField
                            // disabled
                            fullWidth
                            required
                            id="city"
                            name="city"
                            label="City or District"
                            variant="outlined"
                            value={data.city}
                            autoFocus={data.city === '' ? false : true}
                        />
                    </div>
                    <div className="col">   
                        <TextField
                            // disabled
                            fullWidth
                            required
                            id="state"
                            name="state"
                            label="State"
                            variant="outlined"
                            value={data.state}
                            autoFocus={data.state === '' ? false : true}
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col col-md-6">
                        <TextField
                            id="street"
                            name="street"
                            label="Street"
                            fullWidth
                            required
                            variant="outlined"
                            value={data.street}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            error={validationErrors.street === '' ? false : true}
                            helperText={validationErrors.street}
                        />
                    </div>
                    <div className="col">   
                        <TextField
                            id="landmark"
                            name="landmark"
                            label="Landmark (if any)"
                            fullWidth
                            variant="outlined"
                            value={data.landmark}   
                            onChange={handleInputChange}                 
                            onBlur={handleBlur}
                            error={validationErrors.landmark === '' ? false : true}
                            helperText={validationErrors.landmark}
                        />
                    </div>
                </div>
                <div className={classes.actionsContainer}>
                    <div>
                        <Button
                            onClick={props.handleBack}
                            className={classes.button}
                        >
                            Back
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            disabled={validationErrors.zip_code !== '' || validationErrors.area !== '' || validationErrors.street !== '' || validationErrors.landmark !== '' || isSubmitting}
                            className={classes.button}
                        > 
                            {isSubmitting ? <CircularProgress color="secondary" /> : 'Save' }
                        </Button>
                        <Button
                            onClick={props.handleNext}
                            className={classes.button}
                            disabled={!next}
                        >
                            Next {next}
                        </Button>
                    </div>
                </div>
            </form>
            </div>
        );
    } 
}

export default MessAddressForm;