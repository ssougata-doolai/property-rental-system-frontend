import React, { useEffect, useState } from 'react';
import Divider from '@material-ui/core/Divider';
import { makeStyles } from '@material-ui/core/styles';
import TextField from '@material-ui/core/TextField';
import MenuItem from '@material-ui/core/MenuItem';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import axiosInstance from '../../authentication/axios';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import {baseUrl} from '../../authentication/axios';

const availableFor = [
  {
    value: 'A',
    label: 'Anyone',
  },
  {
    value: 'M',
    label: 'Male',
  },
  {
    value: 'F',
    label: 'Female',
  },
];

const prefferableGuest = [
    {
        value: 'W',
        label: 'Working Proffesional',        
    },
    {
        value: 'S',
        label: 'Student',        
    },
    {
        value: 'B',
        label: 'Both',        
    }
];

const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiTextField-root': {
            margin: theme.spacing(1),
            //   width: '25ch',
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

function MessDetailsForm(props) {
    const classes = useStyles();
    const [next, setNext] = useState(false);
    const [isLoading, setLoading] = useState(true);
    const [isSubmitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState(null);
    const [data, setInputData] = React.useState({
        place_available_for: 'A',
        prefferable_guest: '',
        available_from: '',
        food_included: false,
        allow_smoking: false,
        allow_guardians_stay: false,
        allow_drinking: false,
        allow_non_veg: false,
        allow_boys: false,
        allow_girls: false,
        gate_closing_time: null,
        description: ''
    })

    const handleInputChange = (event) => {
        const target = event.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        setInputData({...data, [event.target.name]: value});
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitting(true);
        axiosInstance
            .post(`${baseUrl}mess/create/details/${props.mess_id}/`, {
                place_available_for: data.place_available_for,
                prefferable_guest: data.prefferable_guest,
                available_from: data.available_from,
                food_included: data.food_included,
                no_smoking: data.allow_smoking,
                no_guardians_stay: data.allow_guardians_stay,
                no_drinking: data.allow_drinking,
                no_non_veg: data.allow_non_veg,
                // allow_boys: data.no_boys,
                // allow_girls: data.allow_girls,
                gate_closing_time: data.gate_closing_time,
                description: data.description
            })
            .then((response) => {
                if(response.statusText === 'OK'){
                    setSubmitting(false); 
                    setNext(true);            
                    return response.data;   
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                var errmess = new Error(error.message);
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
        axiosInstance
            .get(`${baseUrl}mess/create/details/${props.mess_id}/`)
            .then((response) => {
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
                var errmess = new Error(error.message);
                throw errmess;   
            })
            .then((response) =>{
                if(response.response) {

                }
                else {
                    setInputData({
                        ...data,
                        place_available_for: response.place_available_for,
                        prefferable_guest: response.prefferable_guest,
                        available_from: response.available_from,
                        food_included: response.food_included,
                        allow_smoking: response.no_smoking,
                        allow_guardians_stay: response.no_guardians_stay,
                        allow_drinking: response.no_drinking,
                        allow_non_veg: response.no_non_veg,
                        gate_closing_time: response.gate_closing_time,
                        description: response.description
                    });
                    setNext(true);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
                setErrors(error.message);
                // if(error.message === '401'){
                //     history.push('/login/');
                // }
                // handleSnackbarMsg(String(error));
                // handleSnackbarOpen();
                // handleClose();
            });
    }, [])

    if(isLoading) {
        return(<div >Loading...</div>);
    }
    else if(errors !== null) {
        return(
            <div>{errors}</div>
        );
    }
    else    
    return (
        <div className="container">
        <form className={classes.root} style={{paddingLeft: '5%'}} onSubmit={handleSubmit}>
            <FormGroup row>
                <div className="col-12 col-md-3">
                <TextField
                    id="place_available_for"
                    name="place_available_for"
                    select
                    fullWidth
                    required
                    label="Available for"
                    value={data.place_available_for}
                    onChange={handleInputChange}
                    // helperText="Please select your currency"
                    variant="outlined"
                >
                    {availableFor.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
                </div>
                <div className="col-12 col-md-3">
                <TextField
                    id="prefferable_guest"
                    name="prefferable_guest"
                    select
                    fullWidth
                    required
                    label="Preferable guest"
                    value={data.prefferable_guest}
                    onChange={handleInputChange}
                    // helperText="Please select your currency"
                    variant="outlined"
                >
                    {prefferableGuest.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
                </div>
                <div className="col-12 col-md-3">
                <TextField
                    id="available_from"
                    name="available_from"
                    type="date"
                    fullWidth
                    required
                    focused
                    label="Available from"
                    value={data.available_from}
                    onChange={handleInputChange}
                    // helperText="Please select your currency"
                    variant="outlined"
                />
                </div>
                <div className="col-12 col-md-3">
                    <FormControlLabel
                        control={<Checkbox checked={data.food_included} onChange={handleInputChange} name="food_included" />}
                        label="Food Included"
                    />
                </div>
            </FormGroup>
            <Divider style={{margin: '3%'}} />
            <FormGroup row>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.allow_smoking} onChange={handleInputChange} name="allow_smoking" />}
                        label="Smoking allowed"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.allow_guardians_stay} onChange={handleInputChange} name="allow_guardians_stay" />}
                        label="Gurdains stay allowed"
                    />
                </div>
                {
                data.place_available_for === 'M' 
                ?
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.allow_girls} onChange={handleInputChange} name="allow_girls" />}
                        label="Girls entry allowed"
                    />
                </div>
                :
                data.place_available_for === 'F' 
                ?
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.allow_boys} onChange={handleInputChange} name="allow_boys" />}
                        label="Boys Entry allowed"
                    />
                </div>
                :
                <div></div>
                }
            </FormGroup>
            <FormGroup row>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.allow_drinking} onChange={handleInputChange} name="allow_drinking" />}
                        label="Drinking allowed"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.allow_non_veg} onChange={handleInputChange} name="allow_non_veg" />}
                        label="Non veg allowed"
                    />
                </div>
                <div className="col col-md-4">
                <TextField
                    type="time"                    
                    fullWidth
                    required
                    focused
                    id="gate_closing_time"
                    name="gate_closing_time"
                    label="Gate closing time"
                    variant="outlined"
                    onChange={handleInputChange}
                    value={data.gate_closing_time}
                />
                </div>
            </FormGroup>
            {/* <label htmlFor="gate_closing_time">Gate closing time</label>
            <input type="time" name="gate_closing_time" /> */}
            <Divider style={{margin: '3%'}} />
            <div className="row">
                <div className="col">
                <TextField
                    fullWidth
                    rows="5"
                    id="description"
                    name="description"
                    label="Description"
                    variant="outlined"
                    onChange={handleInputChange}
                    value={data.description}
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
                    className={classes.button}
                > 
                    {isSubmitting ? <CircularProgress color="secondary" /> : 'Save' }
                </Button>
                <Button
                    onClick={props.handleNext}
                    className={classes.button}
                    disabled={!next}
                    color="secondary"
                >
                    Next {next}
                </Button>
            </div>
            </div>
        </form>        
    </div>        
    );
}

export default MessDetailsForm;