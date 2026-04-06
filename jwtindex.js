const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();

const JWT_SECRET = "random";

app.use(express.json());

const users = [];

app.post('/signup',function(req,res){
    //Input validations will be done later using Zod
    const username = req.body.username;
    const password = req.body.password;

    if(users.find(u => u.username === username)){
        res.json({
            message:`Username ${username} already exists please sign in using username and password!`
        })
        return;
    }

    //Pusing new user into the empty array
    users.push({
        username: username,
        password: password
    });

    res.json({
        message:`Welcome! ${username} You are signed Up!`
    });

    console.log(users);
})

app.post("/signin",function(req,res){

    const username = req.body.username;
    const password = req.body.password;

    const user = users.find((u)=>{
        if(u.username == username && u.password == password){
            return true;
        }else{
            return false;
        }
    })

    if(user){
        const token = jwt.sign({
            username: username
        },JWT_SECRET);
        
        // user.token = token;
        res.json({
            message: token
        })
    }else{
        res.status(403).send({
            message: "Invalid username and password!"
        })
    }
    console.log(users);
})

app.get("/me",(req,res)=>{
    const token = req.headers.token;
    
    const decryptToken = jwt.verify(token,JWT_SECRET);

    const username = decryptToken.username;

    let user = users.find((u)=>{
        if(u.username == username){
            return true;
        }else{
            return false;
        }
    });

    if(user){
        res.json({
            username: user.username,
            password: user.password
        });
    }else{
        res.json({
            message: "Token Invalid! Signin again to generate token."
        })
    }
});

app.listen(3000);

