import request from '../utils/request'

export function login(data) {
    return request({
        url: '/auth/login',
        method: 'post',
        data
    })
}

// 发送邮箱验证码
export function sendEmailCode(data) {
    return request({
        url: '/auth/sendemailcode',
        method: 'post',
        data
    })
}

// 重置密码
export function resetPassword(data) {
    return request({
        url: '/auth/resetpas',
        method: 'post',
        data
    })
}