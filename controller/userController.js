const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const dotenv = require('dotenv');
dotenv.config();

const SECRETKEY = process.env.JWT_SECRET;

const getUser = async (req, res) => {

    try {
        const users = await User.find();
        res.status(200).send({
            message: "Record list",
            users: users
        });
    } catch (error) {
        console.log(error)
    }
}


const signup = async (req, res) => {
    try {
        const { name, email, password, age, city } = req.body;
        const hasedpassword = await bcrypt.hash(password, 12);
        const token = await jwt.sign({
            name: name,
            email: email,
            password: hasedpassword
        }, SECRETKEY,{ expiresIn: 60*24*7 });

        const obj = new User({
            name,
            email,
            password:hasedpassword
        });

        await obj.save();

        res.status(200).json({
            message: "New User created",
            status: 200,
            token: token,
            data: obj
        });
    } catch (error) {
        console.log(error)
    }
}


const signin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existUser = await User.findOne({ email: email });

        
        if (existUser) {
            const matchpassword = await bcrypt.compare(password, existUser.password);        
            if (matchpassword) {
                const token = await jwt.sign({
                    name: existUser.name,
                    email: existUser.email
                }, SECRETKEY,{ expiresIn: 60*24*7 });

                res.status(200).json({
                    message: "Successfully login",
                    status: 200,
                    token: token
                });
            }
            else {
                res.status(200).json({
                    message: "Wrong Password",
                    status: 200
                });
            }
        }
        else {
            res.status(200).json({
                message: "User Not exist",
                status: 200
            });
        }

    } catch (error) {
        console.log(error)
    }
}

const getUserById = async (req, res) => {
    const id = req.params.id;
    try {
        const user = await User.findById(id);
        res.status(200).send({
            message: "Data found",
            user: user
        });
    } catch (error) {
        console.log(error)
    }
}

const deleteUser = async (req, res) => {
    const id = req.params.id;
    try {
        const user = await User.findByIdAndDelete(id);
        res.status(200).send({
            message: "Data found",
            user: user
        });
    } catch (error) {
        console.log(error)
    }
}


const updateUser = async (req, res) => {
    const id = req.params.id;

    const { name, email, password, age, city } = req.body;

    const hasedpassword = await bcrypt.hash(password, 12);

    const obj = {
        name,
        email,
        password: hasedpassword,
        age,
        city
    };
    try {

        const user = await User.findByIdAndUpdate(
            id,
            {
                $set: obj
            },
            { new: true }
        );
        res.status(200).send({
            message: "Record update successfully",
            user: user
        });
    } catch (error) {
        console.log(error)
    }
}

const profile = async (req,res)=>{
       res.status(200).send({
            message: "Successfully login"
        });
}

const logout = async (req,res)=>{
       // expire token
       res.status(200).send({
            message: "Successfully logout"
        });
}

module.exports = {
    getUser,
    signup,
    signin,
    getUserById,
    deleteUser,
    updateUser,
    profile,
    logout
}