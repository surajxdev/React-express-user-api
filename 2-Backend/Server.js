import express from 'express';




const app = express();

const port = 3000;

const users = [
  { id: 1, name: 'Roshan', age: 30 },
  { id: 2, name: 'Dev', age: 25 },
  { id: 3, name: 'Partiva', age: 35 }
];



app.get( '/login', (req, res )=>{
    res.send(" You Are At the Login Page !! ")
})

app.get('/api/User/:id',(req, res)=>{
     console.log('id route hit:', req.params.id);
    const user = users.find((u) => u.id===Number(req.params.id));
    
    if(!user){
        return res.status(404).json({message: "User Not Found !"})};

        res.json(user);
})


app.get ('/api/User', (req,res )=>{
        res.send(users)
        
});




app.listen ( port , ()=>{
    console.log("Server  is Listning At Port Number = " ,  port);
    
})