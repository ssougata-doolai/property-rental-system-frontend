import axios from "axios";
import {baseUrl} from '../../authentication/axios';

export const fetchBlogs = () => (dispatch) => {
    dispatch(blogsLoading(true));
    axios
        .get(baseUrl + 'blog/v1/list/?limit=10')
        .then((response) => {
            if(response.statusText === 'OK'){
                return(response.data);
            }
            else {
                var error = new Error('Error ' + response.status + ': ' + response.statusText);
                error.response = response;
                throw error;
            }
        },
        (error) => {           
            var errmess = new Error(error.response.request.responseText);
            throw errmess;   
        })
        .then((data) => {
            dispatch(addBlogsToStore(data));
        })
        .catch((error) => {
            console.log(error);
            dispatch(blogsLoadingFailed(error));
        });
}

export const blogsLoading = () => ({
    type: "BLOGS_LOAGING"
})

export const blogsLoadingFailed = (errmess) => ({
    type: "BLOGS_LOADING_FAILED",
    payload: errmess
})

export const addBlogsToStore = (blogs) => ({
    type: "ADD_BLOGS_TO_STORE",
    payload: blogs
})