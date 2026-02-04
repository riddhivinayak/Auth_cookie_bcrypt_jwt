const express = require('express');
const app = express();
const port = 3000;              
const cookieParser = require('cookie-parser');
const path = require('path');
const UserModel = require('./models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
app.use(cookieParser());
app.use(express.json());
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public') ));

app.get('/',(req, res) => {
    res.render('index');
});

app.post('/create',  (req, res) => {
    const { username, email, age, password } = req.body;

    bcrypt.genSalt(10, function(err, salt) {
    bcrypt.hash(password, salt,  async function(err, hash) {
        // Store hash in your password DB.
        let createduser = await UserModel.create({ 
            username,
            email,
            age,
            password: hash
        });
       let token =  jwt.sign({email}, "ridddhi_scerect_key")
       res.cookie("token", token)
        res.send(createduser);
    });
})
})

app.get('/login', (req,res)=>{
    res.render('login');
})

app.post('/login',async (req,res)=>{
    let user = await UserModel.findOne({email:req.body.email});
    if(!user){
        return res.status(404).send("Something went wrong");
    }

    bcrypt.compare(req.body.password, user.password, function(err, result) {
      console.log(result)
      if(result)  {
        let token =  jwt.sign({email :user.email}, "ridddhi_scerect_key")
       res.cookie("token", token)
       res.send("yes i know u ")
     } else{
        res.send("fuck offff u bitch i dont u ")
      }
      
    });
})
 
app.get('/logout',(req,res)=>{
    res.cookie("token", null)
    res.redirect('/')
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})