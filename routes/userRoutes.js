const express = require('express');
const {getUser,adduser,getUserById,deleteUser,updateUser} = require('../controller/userController');

const router = express.Router();

router.get('/getuser',getUser);
router.get('/getuser/:id',getUserById);
router.delete('/deleteuser/:id',deleteUser);
router.post('/adduser',adduser);
router.put('/updateuser/:id',updateUser)
const fileFilter = async (req,file,cb)=>{
          const allowedTypes = [
            "image/jpeg",
            "image/png"
          ];

          if(allowedTypes.includes(file.mimetype)){
             cb(null,true);
          }
          else {
            cb(new Error("Only JPEG and PNG allowed"));
          }
}

const storage = multer.diskStorage({
    destination : (req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename: (req,file,cb)=>{
        cb(null,Date.now()+file.originalname);
    }
});

const upload = multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{ 
        fileSize:5*1024
    }
});

// Register a new user and return an authentication token.
router.post('/signup',signup);

// Authenticate an existing user and return an authentication token.
router.post('/signin',signin);

// Return the authenticated user's profile and accept a profile photo upload.
router.post('/profile',auth,upload.single('photo'),profile);

// Log out the authenticated user.
router.post('/logout',auth,logout);

// Change the password for the currently authenticated user.
router.post('/change-password',auth,changePassword);

// Start the forgot-password flow and generate a short-lived reset token.
router.post('/forgot-password',forgotPassword);

// Reset the password using a valid forgot-password token.
router.post('/reset-password',resetPassword);


module.exports = router;