const express = require('express');
const app = express();

let users = [];

app.use(express.json());

app.post('/users',(req,res)=>{
    const { name,email,username } = req.body;

     if(!name || !email || !username ){
          return res.status(400).json({
            success : false,
            message :'name,email,username are requied'
          })
        }
 

     const newUser  = {
        id : users.length + 1,
        name ,
        email,
        username
     }

     users.push(newUser);

     res.status(201).json({
        success : true,
        message : 'new user created successfully',
        data : newUser
     })
})


app.get('/users',(req,res)=>{
    return res.status(200).json({
        success : true,
        totalusers : users.length,
        data : users
    })
})


app.get('/users/:id',(req,res)=>{
    const userId = parseInt(req.params.id);

    const user = users.find((u)=> u.id === userId);

    if(!user){
        return res.status(404).json({
            success:false,
            message:'user not founded'
        })
    }
    res.status(200).json({
      success:true,
      data : user
    })
})

app.put('/users/:id',(req,res)=>{
    const usersId = parseInt(req.params.id);

    const user = users.find((u)=>u.id === usersId);

    if(!user){
        return res.status(404).json({
            success : false,
            message : 'user not founded'
        })
    }
        const { name,email , username } = req.body;

        if(name)user.name = name 
        if(email)user.email = email 
        if(username)user.username = username  

        res.status(200).json({
            success : true,
            message : 'user update successfully',
            data : user
        })
    
})


        app.delete('/users/:id',(req,res)=>{
            const usersId = parseInt(req.params.id);

            const usersIndex = users.findIndex((u)=>u.id === usersId);

            if(usersIndex === -1){
            return res.status(404).json({
            success: false,
            message: "User not found",
             });
            }

           const deletedUser = users.splice(usersIndex, 1);

           res.status(200).json({
           success: true,
           message: "User deleted successfully",
           data: deletedUser[0],
           });


        })

app.listen(3000,()=>{
    console.log(`server running at http://localhost:${3000}` );
    
})