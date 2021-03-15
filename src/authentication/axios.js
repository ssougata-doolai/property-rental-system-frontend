import axios from 'axios';

export const baseUrl = 'https://roomroom.pythonanywhere.com/api/';
// export const baseUrl = 'http://127.0.0.1:8000/api/';

const axiosInstance = axios.create({
    baseURL: baseUrl,
    timeout: 30000,
    headers: {
        Authorization: localStorage.getItem('access_token')
        ? 'Bearer ' + localStorage.getItem('access_token')
        : null,
        'Content-Type': 'application/json',
        accept: 'application/json'
    }
})

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    async function (error) {
        const originalRequest = error.config;
        if(error.response.status === 401 && originalRequest.url === baseUrl + '/token/refresh/') {
            window.location.href = '/login/';
            return Promise.reject(error);
        }

        if(error.response.data.code === 'token_not_valid' || error.response.status === 401) {
            const refreshToken = localStorage.getItem('refresh_token');
            
            if(refreshToken) {
                const tokenParts = JSON.parse(atob(refreshToken.split('.')[1]));
                const now = Math.ceil(Date.now() / 1000);

                if(tokenParts.exp > now) {
                    return axiosInstance
                        .post('token/refresh/', {
                            refresh: refreshToken
                        })
                        .then((response) => {
                            if(response.statusText === 'OK'){
                                return response;
                            }
                            else {
                                var error = new Error('Error ' + response.status + ': ' + response.statusText);
                                error.response = response;
                                throw error;
                            }
                        },
                        (error) => {
                            // console.log(JSON.parse(error.response.request.responseText)['detail']);
                            var errmess = new Error(error.response.request.responseText);
                            throw errmess;   
                        })
                        .then((response) => {
                            localStorage.setItem('access_token', response.data.access);
                            // localStorage.setItem('refresh_token', response.data.refresh);
                            axiosInstance.defaults.headers['Authorization'] = 'Bearer ' + localStorage.getItem('access_token');                        
                            originalRequest.headers['Authorization'] = 'Bearer ' + localStorage.getItem('access_token');
                            return axiosInstance(originalRequest);
                        })
                        .catch((error) => {
                            alert(error);
                        });
                }
                else {
                    console.log("1");
                    var errMes = new Error('401');
                    errMes.response = '401';
                    return Promise.reject(errMes);                }
            }
            else {
                console.log("2");
                var errMess = new Error('401');
                errMess.response = '401';
                return Promise.reject(errMess);
            }
        }
        return Promise.reject(error);
    }
);

export const checkLogin = () => {
    const refreshToken = localStorage.getItem('refresh_token');            
    if(refreshToken) {
        const tokenParts = JSON.parse(atob(refreshToken.split('.')[1]));
        const now = Math.ceil(Date.now() / 1000);

        if(tokenParts.exp > now) {
            return true;
        }
        else {
            return false;
        }
    }
    else {
        return false;
    }
}

export default axiosInstance;