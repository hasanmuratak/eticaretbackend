const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// Login route

router.post('/login', async (req, res) => {

    const { username, password } = req.body;

    try{
        const user = await User.findOne({username});

        if(!user){
            return res.status(400).json({message: "Kullanıcı bulunamadı."});
        }
        const isMatch = await bcrypt.compare({password,user.password});

    }


    
})