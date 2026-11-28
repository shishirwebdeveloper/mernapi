const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();

const SECRETKEY = process.env.JWT_SECRET;

const auth = async (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(200).send({
            message: "No Token Found"
        });
    }
    else {
        try {
            const decode = jwt.verify(token, SECRETKEY)
            req.user = decode;
            next();
        } catch (error) {
            return res.status(200).send({
                message: "Invalid Token"
            });
        }
    }
}

module.exports = auth;