const jwt = require('jsonwebtoken');

const generateJWT =  (payload) => {
    const token =  jwt.sign(payload, process.env.Secret_Key, {expiresIn: '10m'});
    return token;
}
module.exports = generateJWT;