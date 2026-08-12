const express = require('express');
const { registerUser, loginUser } = require('../controllers/user.controller');
const validate = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../validators/user.validator');
const upload = require('../middlewares/upload');

const router = express.Router();
const multer = require('multer')


router.post('/upload', upload.single('image'), (req,res) =>{

    const fileUrl = req.file.path;
    const fileName = req.file.filename;

    console.log(fileName)   
    console.log(fileUrl)   
    
    res.send("Hello, from upload")

});

router.post('/sign-up', validate(registerSchema), registerUser);
router.post('/login', validate(loginSchema), loginUser)



module.exports = router;
