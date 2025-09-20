const jwt = require('jsonwebtoken');
const HTTP_STATUS = require('../Utils/HTTPStatus');
const CustomError = require('../Utils/ErrorHandle');
const asyncWrapper = require('./asyncWrapper');

const tokenAuth = asyncWrapper((req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new CustomError(401, HTTP_STATUS.FAIL, 'Authorization header missing or malformed'));
    }
    const token = authHeader.split(' ')[1];
    if (!token) {
        return next(new CustomError(401, HTTP_STATUS.FAIL, 'Token missing in Authorization header'));
    }
    
    try {
        const currentUser = jwt.verify(token, process.env.Secret_Key);
        req.currentUser = currentUser;
        next();
    } catch (err) {
        return next(new CustomError(403, HTTP_STATUS.FAIL, 'Invalid or expired token'));
    }
});

module.exports = tokenAuth;