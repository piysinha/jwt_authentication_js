const express = require("express");
const app = express();

app.use(express.json());

const users = [];

const generateToken = (length = 12) => {
  return Math.random().toString(36).substring(2, 2 + length);
};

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
        const token = generateToken();
        user.token = token;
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
    
    let user = users.find((u)=>{
        if(u.token == token){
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
})

app.listen(3000);