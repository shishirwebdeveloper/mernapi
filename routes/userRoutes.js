const express = require('express');
const auth = require('../middleware/auth');
const multer = require('multer');

const app = express();

const {getUser,signup,signin,getUserById,deleteUser,updateUser,profile,logout} = require('../controller/userController');

const router = express.Router();

const storage = multer.diskStorage({
    destination : (req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename: (req,file,cb)=>{
        cb(null,Date.now()+file.originalname);
    }
});

const upload = multer({storage});

//router.get('/getuser',getUser);
//router.get('/getuser/:id',getUserById);
//router.delete('/deleteuser/:id',deleteUser);
router.post('/signup',signup);
router.post('/signin',signin);
router.post('/profile',auth,upload.single('photo'),profile);
//router.post('/changepassword',auth,changepassword);
//router.post('/forgotpassword',auth,forgotpassword);
router.post('/logout',auth,logout);
//router.put('/updateuser/:id',updateUser)


module.exports = router;