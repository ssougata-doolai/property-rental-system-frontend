import React from 'react';
import {useHistory} from 'react-router-dom';
import { makeStyles } from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
        flexWrap: 'wrap',
        minWidth: 300,
        // width: '100%',
    },
}));

function PostYourMess() {
    const classes = useStyles();
    const history = useHistory();

    const createNewPg = () => {
        history.push('/add-pg-mess/');
    }

    return (
        <Card className={classes.root}>
            <CardActionArea onClick={createNewPg}>
                <CardMedia
                    component="img"
                    alt="Click here for free advertisement of your mess or pg"
                    height="140"
                    image="/static/images/cards/contemplative-reptile.jpg"
                    title="Contemplative Reptile"
                />
                <CardContent>
                    <Typography variant="body2" color="textSecondary" component="p">
                    </Typography>
                </CardContent>
            </CardActionArea>
            {/* <CardActions>
                <Button size="small" color="primary">
                    Share
          </Button>
                <Button size="small" color="primary">
                    Learn More
          </Button>
            </CardActions> */}
        </Card>
    );
}

function CreateAdDiv() {
    const history = useHistory();
    const createAd = () => {
        history.push('/add-pg-mess/');
    }

    return(
        <div className="container">
            <div className="create-ad-div">
                <div className="row">
                    <div className="col-12 col-md-6">
                        <h3><b>Do you have property for rent?</b></h3>
                        <p>
                        Apka room provides you free advertisement of your property !
                        </p>
                    </div>
                    <div className="col-12 col-md-6" style={{ textAlign: "center" }}>
                        <div className="div-item" onClick={createAd}>
                            <h4>Get Started</h4>
                        <i class="fa fa-arrow-circle-right fa-3x"></i>                   
                        </div>
                     </div>
                </div>
            </div>                
        </div>
    )
}

export default CreateAdDiv;