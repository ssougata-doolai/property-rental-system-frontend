import React, { useEffect } from 'react';
import { connect } from "react-redux";
import { Link, withRouter } from 'react-router-dom';
import { fetchBlogs } from '../../redux/blog/ActionCreator';
import { makeStyles } from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Skeleton from '@material-ui/lab/Skeleton';

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
    },
    details: {
        display: 'flex',
        flexDirection: 'column',
    },
    content: {
        flex: '1 0 auto',
    },
    cover: {
        width: 151,
    },
    controls: {
        display: 'flex',
        alignItems: 'center',
        paddingLeft: theme.spacing(1),
        paddingBottom: theme.spacing(1),
    },
    playIcon: {
        height: 38,
        width: 38,
    },
}));

function DisplayBlogItem({blog}) {
    const classes = useStyles();
    return (
        <Card className={classes.root} >
            <div className={classes.details}>
                <CardContent className={classes.content}>
                    <Typography component="h5" variant="h5">
                        {blog.title}
                    </Typography>
                    <Typography variant="subtitle1" color="textSecondary">
                        Mac Miller
                    </Typography>
                </CardContent>
                <div className={classes.controls}>
                    <Link to={`/blogs/${blog.slug}/`}>
                        Read more...   
                    </Link>
                    <Link to="">
                        Share
                    </Link>
                </div>
            </div>
            <CardMedia
                className={classes.cover}
                image="/static/images/cards/live-from-space.jpg"
                title="Live from space album cover"
            />
        </Card>
    );
}

const mapStateToProps = (state) => {
    return {
        blogs: state.blogs
    }
}

const mapDispatchToProps = (dispatch) => ({
    fetchBlogs: () => { dispatch(fetchBlogs()) }
})

function BlogList({ blogs, fetchBlogs }) {
    useEffect(() => {
        fetchBlogs();
    }, [fetchBlogs]);

    if (blogs.isLoading === true) {
        return (
            <div style={{padding: '2%'}}>
            <div className="container">
            <div className="row">
                <div className="col-12 col-md-6">
                    <Skeleton variant="rect" height={118} />
                </div>
                <div className="col-12 col-md-6">
                    <Skeleton variant="rect" height={118} />
                </div>
            </div>
            </div>
            </div>
        );
    }
    else if (blogs.errMess) {
        return (
            <div>
                {blogs.errMess}
            </div>
        );
    }
    else {
        console.log(blogs);
        return (
            <div style={{padding: '2%'}}>
            <div className="container">
                <Grid container spacing={2}>
                    {blogs.blogs.map((blog) => (
                        <Grid item xs={12} sm={6} key={blog.slug}>
                            <DisplayBlogItem blog={blog} />
                        </Grid>
                    ))}
                </Grid>
            </div>
            </div>
        );
    }
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(BlogList));