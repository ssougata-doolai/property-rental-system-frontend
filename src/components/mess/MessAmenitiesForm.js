import React, { useEffect, useState } from 'react';
import Divider from '@material-ui/core/Divider';
import { makeStyles } from '@material-ui/core/styles';
import Checkbox from '@material-ui/core/Checkbox';
import axiosInstance from '../../authentication/axios';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import {baseUrl} from '../../authentication/axios';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
    root: {
        '& .MuiTextField-root': {
            margin: theme.spacing(1),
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

function MessAmenitiesForm(props) {
    const classes = useStyles();
    const history = useHistory();
    const [refresh, setRefresh] = useState(false);
    const [next, setNext] = useState(false);
    const [isLoading, setLoading] = useState(true);
    const [isSubmitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState(null);
    const [data, setInputData] = useState({
        laundry: false,
        room_cleaning: false,
        warden_facility: false,
        lift: false,
        wifi: false,
        cooking_allow: false,
        power_backup: false,
        parking_for_cycle: false,
        parking_for_motor_bike: false,
        parking_for_car: false,
    });

    useEffect(() => {
        axiosInstance
            .get(`${baseUrl}mess/create/amenites/${props.mess_id}/`)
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
            .then((response) => {
                if(response.response){

                }
                else {
                    setInputData({
                        ...data,
                        laundry: response.laundry,
                        room_cleaning: response.room_cleaning,
                        warden_facility: response.warden_facility,
                        wifi: response.wifi,
                        lift: response.lift,
                        cooking_allow: response.cooking_allow,
                        power_backup: response.power_backup,
                        parking_for_cycle: response.parking_for_cycle,
                        parking_for_motor_bike: response.parking_for_motor_bike,
                        parking_for_car: response.parking_for_car,
                    })
                    setNext(true);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
                setErrors(error.message);
            });
    }, [refresh]);

    const handleInputChange = (event) => {
        setInputData({...data, [event.target.name]: event.target.checked});
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        axiosInstance
            .post(`${baseUrl}mess/create/amenites/${props.mess_id}/`, data)
            .then((response) => {
                if(response.statusText === 'OK'){
                    console.log(response.data);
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
                console.log(error);   
                setNext(false);            
            });
    }
    const handleVerification = () => {
        axiosInstance
            .post(`${baseUrl}mess/publish/${props.mess_id}/`, data)
            .then((response) => {
                if(response.statusText === 'OK'){
                    console.log(response.data);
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
            .then(() =>{
                history.push('/my-mess-list/');
            })
            .catch((error) => {
                setNext(false);
                console.log(error);               
            });
    }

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
            <form className={classes.root} style={{paddingLeft: '5%'}} onSubmit={handleSubmit}>
            <FormGroup row>
            <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.parking_for_cycle} onChange={handleInputChange} name="parking_for_cycle" />}
                        label="Parking for cycle"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.parking_for_motor_bike} onChange={handleInputChange} name="parking_for_motor_bike" />}
                        label="Parking for morot bike"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.parking_for_car} onChange={handleInputChange} name="parking_for_car" />}
                        label="Parking for car"
                    />
                </div>
            </FormGroup>
            <FormGroup row>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.warden_facility} onChange={handleInputChange} name="warden_facility" />}
                        label="Warden facility"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.room_cleaning} onChange={handleInputChange} name="room_cleaning" />}
                        label="Room cleaning"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.cooking_allow} onChange={handleInputChange} name="cooking_allow" />}
                        label="Cooking allow"
                    />
                </div>
            </FormGroup>
            <FormGroup row>
                <div className="col col-md-3">
                    <FormControlLabel
                        control={<Checkbox checked={data.power_backup} onChange={handleInputChange} name="power_backup" />}
                        label="Power backup"
                    />
                </div>
                <div className="col col-md-3">
                    <FormControlLabel
                        control={<Checkbox checked={data.lift} onChange={handleInputChange} name="lift" />}
                        label="Lift"
                    />
                </div>
                <div className="col col-md-3">
                    <FormControlLabel
                        control={<Checkbox checked={data.wifi} onChange={handleInputChange} name="wifi" />}
                        label="Wifi"
                    />
                </div>
                <div className="col col-md-3">
                    <FormControlLabel
                        control={<Checkbox checked={data.laundry} onChange={handleInputChange} name="laundry" />}
                        label="Laundry"
                    />
                </div>
            </FormGroup>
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
                    onClick={handleVerification}
                    className={classes.button}
                    disabled={!next}
                    color="secondary"
                >
                   Submit for verification
                </Button>
            </div>
            </div>
            </form>
        );
    }   
}

export default MessAmenitiesForm;