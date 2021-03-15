import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import TextField from '@material-ui/core/TextField';
import MenuItem from '@material-ui/core/MenuItem';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import axiosInstance from '../../authentication/axios';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import Divider from '@material-ui/core/Divider';
import { useHistory } from 'react-router-dom';
import {baseUrl} from '../../authentication/axios';

const personsPerRoom = [
    {
      value: '1',
      label: '1',
    },
    {
      value: '2',
      label: '2',
    },
    {
      value: '3',
      label: '3',
    },
    {
        value: '4',
        label: '4',
    },
  ];
  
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

function MessRoomForm(props) {
    let history = useHistory()
    const [next, setNext] = useState(false);
    const [isLoading, setLoading] = useState(true);
    const [errors, setErrors] = useState(null);
    const [data, setInputData] = useState({
        persons_per_room: '1',
        expected_rent_per_person: '',
        expected_deposit_per_person: '',
        cupboard: false,
        bedding: false,
        ac: false,
        tv: false,
        geyser: false,
        attached_bathroom: false
    })

    const handleInputChange = (event) => {
        const target = event.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        setInputData({...data, [event.target.name]: value});
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        axiosInstance
            .post(`${baseUrl}mess/create/room/${props.mess_id}/`, data)
            .then((response) => {
                if(response.statusText === 'OK'){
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
                if(error.request.response) {
                    var errmess = new Error(error.request.response);
                }                    
                else {
                    var errmess = new Error(error.message);
                }                
                throw errmess;   
            })
            .catch((error) => {
                console.log(error);
                setNext(false);
                // handleSnackbarMsg(String(error));
                // handleSnackbarOpen();
                // handleClose();
            });
    }

    useEffect(() => {
        axiosInstance
            .get(`${baseUrl}mess/create/room/${props.mess_id}/`)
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
                if(error.request.response) {
                    var errmess = new Error(error.request.response);
                }                    
                else {
                    var errmess = new Error(error.message);
                }                
                throw errmess;   
            })
            .then((response) =>{
                if(response.response) {

                }
                else if(response.length !== 0) {
                    setInputData({
                        ...data,
                        persons_per_room: response[0].persons_per_room,
                        expected_rent_per_person: response[0].expected_rent_per_person,
                        expected_deposit_per_person: response[0].expected_deposit_per_person,
                        cupboard: response[0].cupboard,
                        bedding: response[0].bedding,
                        ac: response[0].ac,
                        tv: response[0].tv,
                        attached_bathroom: response[0].attached_bathroom,
                        geyser: response[0].geyser,
                    });
                    setNext(true);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                if(error.message === '401'){
                    history.push('/login/');
                }             
                setLoading(false);
                setErrors(error.message);
                // handleSnackbarMsg(String(error));
                // handleSnackbarOpen();
                // handleClose();
            });
    }, [])

    const classes = useStyles();
    if(isLoading) {
        return(<div>
                Loading...
            </div>
        );
    }
    else if(errors != null){
        return(
            <div>{errors}</div>
        );
    }
    return(
        <div className={classes.actionsContainer}>
            <form className={classes.root} style={{paddingLeft: '5%'}} onSubmit={handleSubmit}>
            <FormGroup row>
                <div className="col-12 col-md-4">
                <TextField
                    id="persons_per_room"
                    name="persons_per_room"
                    select
                    fullWidth
                    required
                    label="Person per room"
                    value={data.persons_per_room}
                    onChange={handleInputChange}
                    // helperText="Please select your currency"
                    variant="outlined"
                >
                    {personsPerRoom.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
                </div>
                <div className="col-12 col-md-4">
                <TextField
                    id="expected_rent_per_person"
                    name="expected_rent_per_person"
                    fullWidth
                    required
                    label="Expected rent per person"
                    value={data.expected_rent_per_person}
                    onChange={handleInputChange}
                    // helperText="Please select your currency"
                    variant="outlined"
                />
                </div>
                <div className="col-12 col-md-4">
                <TextField
                    id="expected_deposit_per_person"
                    name="expected_deposit_per_person"
                    fullWidth
                    required
                    label="Expected deposite per person"
                    value={data.expected_deposit_per_person}
                    onChange={handleInputChange}
                    // helperText="Please select your currency"
                    variant="outlined"
                />
                </div>
            </FormGroup>
            <Divider style={{margin: '3%'}} />
            <FormGroup row>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.cupboard} onChange={handleInputChange} name="cupboard" />}
                        label="Cupboard"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.bedding} onChange={handleInputChange} name="bedding" />}
                        label="Bedding"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.ac} onChange={handleInputChange} name="ac" />}
                        label="AC"
                    />
                </div>
            </FormGroup>
            <FormGroup row>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.tv} onChange={handleInputChange} name="tv" />}
                        label="TV"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.geyser} onChange={handleInputChange} name="geyser" />}
                        label="Geyser"
                    />
                </div>
                <div className="col col-md-4">
                    <FormControlLabel
                        control={<Checkbox checked={data.attached_bathroom} onChange={handleInputChange} name="attached_bathroom" />}
                        label="Geyser"
                    />
                </div>
            </FormGroup>
            <Divider style={{margin: '3%'}} />

            <div className={classes.actionsContainer}>
            <div>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    className={classes.button}
                > 
                    {/* {isSubmitting ? <CircularProgress color="secondary" /> : 'Save' } */}
                    save
                </Button>
                <Button
                    onClick={props.handleNext}
                    className={classes.button}
                    disabled={!next}
                    color="secondary"
                >
                    Next 
                </Button>
            </div>
            </div>
        </form>        
        </div>
    );
}

export default MessRoomForm;