import axios from "axios";
import axiosInstance from '../../authentication/axios';
import {baseUrl} from '../../authentication/axios';

export const fetchMesses = (query) => (dispatch) => {
    dispatch(messesLoading(true));
    axios
        .get(baseUrl + 'mess/list/' + query )
        .then((response) => {
            if(response.statusText === 'OK'){
                return(response.data.results);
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
        .then((messes) => {
            dispatch(addMessesToStore(messes));
        })
        .catch((error) => {
            console.log(error);
            dispatch(messesLoadingFailed(error));
        });
}

export const messesLoading = () => ({
    type: "MESSES_LOADING"
});

export const messesLoadingFailed = (errmess) => ({
    type: "MESSES_LOADING_FAILED",
    payload: errmess
});

export const addMessesToStore = (messes) =>({
    type: "ADD_MESSES_TO_STORE",
    payload: messes
});

export const fetchMyMesses = () => (dispatch) => {
    dispatch(myMessesLoading(true));
    axiosInstance
        .get(`${baseUrl}mess/user-mess-list/1/`)
        .then((response) => {
            if(response.statusText === 'OK'){
                return(response.data.results);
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
        .then((messes) => {
            dispatch(addMyMessesToStore(messes));
        })
        .catch((error) => {
            console.log(error);
            dispatch(myMessesLoadingFailed(error));
        });
}

export const myMessesLoading = () => ({
    type: "MY_MESSES_LOADING"
});

export const addMyMessesToStore = (messes) => ({
    type: "ADD_MY_MESSES_TO_STORE",
    payload: messes
});

export const myMessesLoadingFailed = (errmess) => ({
    type: "MY_MESSESLOADING_FAILED",
    payload: errmess
})

