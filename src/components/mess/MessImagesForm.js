import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import axiosInstance from '../../authentication/axios';
import { useHistory } from 'react-router-dom';
import TextField from '@material-ui/core/TextField';
import Divider from '@material-ui/core/Divider';
import MenuItem from '@material-ui/core/MenuItem';
import {baseUrl} from '../../authentication/axios';

const imageType = [
    {
        value: 'Kitchen',
        label: 'Kitchen',
    },
    {
        value: 'Bedroom',
        label: 'Bedroom',
    },
    {
        value: 'Dining',
        label: 'Dining',
    },
    {
        value: 'Drawing',
        label: 'Drawing',
    },
    {
        value: 'Hall',
        label: 'Hall',
    },
    {
        value: 'Bathroom',
        label: 'Bathroom',
    },
    {
        value: 'Balcony',
        label: 'Balcony',
    },
    {
        value: 'Outside',
        label: 'Outside',
    },
    {
        value: 'Other',
        label: 'Other',
    },
];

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
    paper: {
        padding: theme.spacing(2),
        textAlign: 'center',
        color: theme.palette.text.secondary,
    },
}));

function DisplayImages({imageUrl, image_id, type, mess_id}) {
    const classes = useStyles();
    const [data, setData] = useState({
        image_id: image_id,//image[1].image_id,
        imageUrl: imageUrl,//image[1].image, 
        image: null,
        type: type//image[1].type
    })
    const handleInputChange = (event) => {
        const target = event.target;
        const value = target.type === 'file' ? target.files[0] : target.value;
        setData({...data, [target.name]: value});
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        let formData = new FormData();
        if(data.image){
            formData.append('image', data.image, data.image.name);
        }            
        formData.append('type', data.type);
        axiosInstance
            .post(`${baseUrl}mess/create/image/${mess_id}/${data.image_id}/`, formData, {
                headers: {
                    'content-type': 'multipart/form-data'
                }
            })
            .then((response) =>{
                if(response.statusText === 'OK'){
                    return response.data.result;                                        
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
            .then((result) =>{
                setData({
                    ...data,
                    imageUrl: result.image,
                })
            })
            .catch((error) => {
                console.log(error.message);
            });
            
    }

    const handleDelete = () => {
        axiosInstance
            .delete(`${baseUrl}mess/create/image/${mess_id}/${data.image_id}/`)
            .then((response) => {
                if(response.statusText === 'OK'){                
                    console.log(response.data);
                    var deletedDiv = document.getElementById(`${data.image_id}`);
                    deletedDiv.remove();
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
                console.log(error.message);
            })
    }

    return(
            <Card className={classes.root}>
                <CardActionArea>
                    <CardMedia
                        component="img"
                        alt="Contemplative Reptile"
                        height="140"
                        image={data.imageUrl}
                        title="Contemplative Reptile"
                    />
                    <CardContent>
                        {/* <Typography gutterBottom variant="h6" component="h4">
                        </Typography> */}
                        <Typography variant="body2" color="textSecondary" component="p">
                        <form onSubmit={handleSubmit}>
                            <TextField
                                name="image"
                                type="file"
                                fullWidth
                                focused
                                label="Change image"
                                // helperText="Please select your currency"
                                variant="outlined"
                                onChange={handleInputChange}
                            />      
                            <TextField
                                name="type"
                                select
                                fullWidth
                                label="Image type"
                                value={data.type}
                                onChange={handleInputChange}
                                // helperText="Please select your currency"
                                variant="outlined"
                            >
                                {imageType.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                            <button size="small" type="submit" className="btn btn-success">
                                Save Change
                            </button>
                            <button size="small" className="btn btn-danger" onClick={handleDelete}>
                                Delete
                            </button>
                        </form>
                        </Typography>
                    </CardContent>
                </CardActionArea>
                {/* <CardActions>
                    <Button size="small" color="primary">
                        Save
                    </Button>
                    <Button size="small" color="primary">
                        Delete
                    </Button>
                </CardActions> */}
            </Card>
    );
    
}

export default function MessImagesForm(props) {
    const classes = useStyles();
    const [next, setNext] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [images, setImages] = useState([]);
    const [data, setInputData] = useState({
        image: null,
        type: ''
    });
    const [isLoading, setLoading] = useState(true);
    const [errors, setErrors] = useState(null);
    let history = useHistory();

    useEffect(() => {
        axiosInstance.get(`${baseUrl}mess/create/image/${props.mess_id}/`)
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
                // console.log(JSON.parse(error.response.request.responseText)['detail']);
                var errmess = new Error(error.message);
                throw errmess;   
            })
            .then((response) => {
                // console.log(response.length);
                var result = Object.keys(response).map(function (key) { 
                    return [key, response[key]]; 
                }); 
                setLoading(false);
                setImages(result);
                if(result.length !== 0) {
                    setNext(true);
                }
            })
            .catch((error) => {
                setLoading(false);
                setErrors(error.message);
                console.log(error.message);
                if(error.message === '401'){
                    history.push('/login/');
                }
            });
    }, [refresh]);

    const handleInputChange = (event) => {
        const target = event.target;
        const value = target.type === 'file' ? target.files[0] : target.value;
        setInputData({...data, [target.name]: value});
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        let formData = new FormData();
        formData.append('image', data.image, data.image.name);
        formData.append('type', data.type);
        axiosInstance
            .post(`${baseUrl}mess/create/image/${props.mess_id}/`, formData,{
                headers: {
                    'content-type': 'multipart/form-data'
                }
            })
            .then((response) =>{
                if(response.statusText === 'OK'){
                    return response.data.result;
                }
                else {
                    var error = new Error('Error ' + response.status + ': ' + response.statusText);
                    error.response = response;
                    throw error;
                }
            },
            (error) => {
                var errmess = new Error(error);
                throw errmess;   
            })
            .then((image) =>{
                images.concat(image);
                setNext(true);
                console.log(images);
                // var el = document.getElementById(props.mess_id);                
                // var newChild  = <Grid item xs={6} sm={3} id={images.image_id} key={images.image_id}>
                //         <DisplayImages imageUrl={image.image} image_id={image.image_id} type={image.type} mess_id={props.mess_id} />
                //     </Grid>
                // console.log(newChild);
                // el.appendChild(newChild);
                // console.log(image.image_id);
            })
            .catch((error) => {
                console.log(error.message);
            });
    }

    const handleRefresh = () => {
        setLoading(true);
        setErrors(null);
        setRefresh(!refresh);
    }

    if(isLoading === true) {
        return(
            <div> Loading ... </div>        
        );
    }
    else if(errors !== null) {
        return(
            <React.Fragment>
                <div>{errors}</div>
                <div className={classes.actionsContainer}>
                    <Button
                        color="primary"
                        onClick={handleRefresh}
                        className={classes.button}
                    >
                        Refresh
                    </Button>
                </div>
            </React.Fragment>

        );
    }
    else {
        return (
            <React.Fragment>
                <div className="container">
                    <Grid container spacing={3} id={props.mess_id}>
                        {Object.keys(images).map((key) => (
                            <Grid item xs={6} sm={3} id={images[key][1].image_id} key={images[key][1].image_id}>
                                <DisplayImages imageUrl={images[key][1].image} image_id={images[key][1].image_id} type={images[key][1].type} mess_id={props.mess_id} />
                            </Grid>
                        ))}       
                    </Grid>
                    <Divider style={{margin: '3%'}} />

                    <form className={classes.root} onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-12 col-md-4">
                                <TextField
                                    id="image"
                                    name="image"
                                    type="file"
                                    fullWidth
                                    required
                                    focused
                                    label="Image"
                                    // helperText="Please select your currency"
                                    variant="outlined"
                                    onChange={handleInputChange}
                                />                                
                            </div>
                            <div className="col-12 col-md-4">
                                <TextField
                                    id="type"
                                    name="type"
                                    select
                                    fullWidth
                                    required
                                    label="Image type"
                                    value={data.type}
                                    onChange={handleInputChange}
                                    // helperText="Please select your currency"
                                    variant="outlined"
                                >
                                    {imageType.map((option) => (
                                        <MenuItem key={option.value} value={option.value}>
                                            {option.label}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </div>
                            <div className="col-12 col-md-4">
                                <button className="btn btn-primary" type="submit">Upload image</button>
                            </div>
                        </div>
                    </form>
                    <Divider style={{margin: '3%'}} />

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
                            disabled={!next}
                            onClick={props.handleNext}
                            className={classes.button}
                        > 
                            Next
                        </Button>
                    </div>
                    </div>
                </div>            
            </React.Fragment>
        );
    }    
}
