const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const privateKey = fs.readFileSync(path.join(__dirname, '..', 'keys', 'private.pem'), 'utf8');
const publicKey = fs.readFileSync(path.join(__dirname, '..', 'keys', 'public.pem'), 'utf8');

module.exports = {
    sign: function (payload) {
        return jwt.sign(payload, privateKey, {
            algorithm: 'RS256',
            expiresIn: '1d'
        });
    },
    verify: function (token) {
        try {
            return jwt.verify(token, publicKey, {
                algorithms: ['RS256']
            });
        } catch (error) {
            return null;
        }
    }
};
