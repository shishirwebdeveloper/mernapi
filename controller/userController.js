const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/userModel");
const dotenv = require('dotenv');
dotenv.config();

const SECRETKEY = process.env.JWT_SECRET;

// Hash a password before storing or changing it.
const hashPassword = (password) => bcrypt.hash(password, 12);

// Return consistent authentication errors for password operations.
const sendPasswordError = (res, status, message) =>
    res.status(status).json({ message, status });

// GET /api/v1/users/getuser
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
        if (!name || !email || !password) {
            return sendPasswordError(res, 400, "Name, email and password are required");
        }

        const hasedpassword = await hashPassword(password);
        const token = await jwt.sign({
            id: null,
            name: name,
            email: email,
            purpose: "authentication"
        }, SECRETKEY,{ expiresIn: 60*24*7 });

        const obj = new User({
            name,
            email,
            password:hasedpassword
        });

        await obj.save();

        const loginToken = await jwt.sign({
            id: obj._id,
            name: obj.name,
            email: obj.email,
            purpose: "authentication"
        }, SECRETKEY,{ expiresIn: 60*24*7 });

        res.status(200).json({
            message: "New User created",
            status: 200,
            token: loginToken,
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
                    id: existUser._id,
                    name: existUser.name,
                    email: existUser.email,
                    purpose: "authentication"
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

// Change a password for the currently authenticated user.
const changePassword = async (req, res) => {
    try {
         const { currentPassword, newPassword } = req.body;

         if (!currentPassword || !newPassword) {
             return sendPasswordError(res, 400, "Current password and new password are required");
         }

         const user = await User.findById(req.user.id);
         if (!user) {
             return sendPasswordError(res, 404, "User not found");
         }

         const passwordMatches = await bcrypt.compare(currentPassword, user.password);
         if (!passwordMatches) {
             return sendPasswordError(res, 400, "Current password is incorrect");
         }

         if (currentPassword === newPassword) {
             return sendPasswordError(res, 400, "New password must be different");
         }

         user.password = await hashPassword(newPassword);
         await user.save();

         return res.status(200).json({
             message: "Password changed successfully",
             status: 200
         });
    } catch (error) {
         console.error(error);
         return sendPasswordError(res, 500, "Could not change password");
    }
};

// Generate a short-lived reset token for a forgot-password request.
const forgotPassword = async (req, res) => {
    try {
         const { email } = req.body;
         if (!email) {
             return sendPasswordError(res, 400, "Email is required");
         }

         const user = await User.findOne({ email });
         if (!user) {
             // Do not reveal whether an account exists for this email.
             return res.status(200).json({
                 message: "If the email exists, password reset instructions will be sent",
                 status: 200
             });
         }

         const rawToken = crypto.randomBytes(32).toString("hex");
         user.resetPasswordToken = crypto.createHash("sha256").update(rawToken).digest("hex");
         user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
         await user.save();

         // Replace this response with email delivery before production use.
         return res.status(200).json({
             message: "Password reset token generated",
             status: 200,
             resetToken: rawToken,
             expiresInMinutes: 15
         });
    } catch (error) {
         console.error(error);
         return sendPasswordError(res, 500, "Could not process forgot-password request");
    }
};

// Reset a password using a valid, unexpired forgot-password token.
const resetPassword = async (req, res) => {
    try {
         const { token, newPassword } = req.body;
         if (!token || !newPassword) {
             return sendPasswordError(res, 400, "Reset token and new password are required");
         }

         const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
         const user = await User.findOne({
             resetPasswordToken: hashedToken,
             resetPasswordExpires: { $gt: new Date() }
         });

         if (!user) {
             return sendPasswordError(res, 400, "Reset token is invalid or expired");
         }

         user.password = await hashPassword(newPassword);
         user.resetPasswordToken = undefined;
         user.resetPasswordExpires = undefined;
         await user.save();

         return res.status(200).json({
             message: "Password reset successfully",
             status: 200
         });
    } catch (error) {
         console.error(error);
         return sendPasswordError(res, 500, "Could not reset password");
    }
};

module.exports = {
    getUser,
    signup,
    signin,
    getUserById,
    deleteUser,
    updateUser,
    profile,
    logout,
    changePassword,
    forgotPassword,
    resetPassword
}