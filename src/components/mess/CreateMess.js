import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axiosInstance from '../../authentication/axios';
import {baseUrl} from '../../authentication/axios';

function CreateMess() {
    let history = useHistory();
    useEffect(() =>{
        axiosInstance
        .post(baseUrl + 'mess/create/')
        .then((response) =>{
            if(response.statusText === 'OK'){
                if(response.data.response){
                    console.log(response.data);
                    history.push(`/my-mess-list/`);
                }
                else{
                    console.log(response.data.id);
                    history.push(`/add-pg-mess/${response.data.id}`);
                }                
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
        .catch((error) => {
            console.log(error.message);
            if(error.message === '401'){
                history.push('/login/');
            }
        });
    },[history]);

    return(
        <div>Setting up initial process...</div>
    )
}

export default CreateMess;