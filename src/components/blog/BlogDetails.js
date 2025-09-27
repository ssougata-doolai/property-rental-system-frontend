import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import {baseUrl} from '../../authentication/axios';

const mapStateToProps = (state) => {
    return {
        blogs: state.blogs
    }
}

function BlogDetails(props) {
    const [blog, setBlog] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [errMess, setError] = useState(null);

    useEffect(() => {
        const { slug } = props.match.params;
        if(props.blogs.blogs.length !== 0) {
            const blog = props.blogs.blogs.filter((blog) => blog.slug === slug);
            setBlog(blog[0]);
            setLoading(false);
        }
        else {
            axios
                .get(`${baseUrl}blog/v1/details/${slug}/`)
                .then((response) =>{
                    if(response.statusText === 'OK'){
                        const blog = response.data;
                        setBlog(blog);
                        setLoading(false);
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
                });
        }
    }, []);

    if(isLoading === true) {
        return (
            <div>Loading</div>
        );
    }
    else if(errMess !== null) {
        return (
            <div>
                Error
            </div>
        )
    }
    else {
        return (
            <div className="container">
                <div style={{ paddingBlockStart: '6%' }}>
                    <h1>{blog.title}</h1>
                    <div className="" dangerouslySetInnerHTML={{__html: blog.text}}></div>
                </div>
            </div>
        );
    }
}

export default withRouter(connect(mapStateToProps)(BlogDetails));