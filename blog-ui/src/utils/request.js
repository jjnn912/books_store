import axios  from "axios";
import { ElMessage,ElMessageBox } from "element-plus";

//创建Axios实例
const service = axios.create({
    baseURL: 'http://localhost:3000',
    timeout: 5000,
});

//请求拦截器
service.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`; // 让每个请求携带token
        }
        return config
    },
    (error) => {
        console.log('请求错误',error);
        return Promise.reject(error)
    }
)



//响应拦截器
service.interceptors.response.use(
    (response) => {
        // const res = response.data;
        
        // if (res.code !== 200) {
        //     ElMessage({
        //         message: res.message,
        //         type: 'error',
        //         duration: 5 * 1000,
        //     })
        //     return Promise.reject(new Error(res.message || 'Error'))
        // }
        return response.data
    },
    (error) => {
        ElMessage({
            message: error.message,
            type: 'error',
            duration: 5 * 1000,
        })
        return Promise.reject(error)
    }
)


export default service