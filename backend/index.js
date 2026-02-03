import "dotenv/config"
import cors from "cors"
import express from "express"
import session from "express-session";
const app=express()
app.use(express.json)
app.use(express.urlencoded({extended:true}))
app.use(cors())


app.use(
    session({
        secret: "super-secret-key",
        resave: false,
        saveUninitialized: true,
        cookie: {
            secure: false,
            maxAge: 1000 * 60 * 60
        }
    })
);

let users=[
    {id:1,login:"mery@gmil.com",password:"1234"}
]

app.get("/login", (req, res) => {
    const { login, password } = req.query;
    const usersValues = users.find(user => user.login.toLowerCase() === login.toLowerCase() && user.password === password)
    if (usersValues) {
        let newUser={...usersValues}
        delete newUser.password
        req.session.user = newUser
        return res.json(newUser);
    }
    return res.json({
        message: "invalid login or password"
    });
});


app.post("/register",(req,res)=>{
    const{name,emale,login,password}=req.body
    let val={id:Date.now(),name,emale,login,password}
    users.push(val)
    let newValue={
        ...val
    }
    req.session.user={
        newValue
    }
    res.json(newValue)

})


app.get("/profile", (req, res)=>{

    if(req.session.user){
        return res.json(req.session.user)
    }
    res.json({message:"not logged in"})

})

app.get("/logout", (req, res)=>{

    if(req.session.user){
        req.session.user=null
        return res.json("logout user")
    }
    res.json({message:"not logged in"})

})


app.listen(process.env.APP_PORT,()=> console.log("Server is running"))