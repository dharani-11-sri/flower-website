const express=require("express")  
const cors=require("cors")
const jwt=require('jsonwebtoken');
const  bcrypt=require('bcryptjs');

const app=express()
const port=7000
                                          
app.use(cors())
app.use(express.json())

const users = []; 

const secretKey = 'your-secret-key';

  // app.get("/get",(req,res)=>{
    //    res.send("get data send")
// })

// Register route


app.post('/register',async(req,res)=>{
    const {username,password}=req.body;
    const hashedPassword= await bcrypt.hash(password,10);
    users.push({username,password:hashedPassword});
    res.sendStatus(201);
    console.log("User registered Successfully")
})

// Login route
app.post('/login',async(req,res)=>{
    const {username,password}=req.body;
    const user=users.find((us)=>us.username===username)
    if(user){
       const isValiduser=await bcrypt.compare(password,user.password,);
       if(isValiduser){
            const token=await jwt.sign({username},secretKey,{expiresIn:'1hr'})
            res.json({ token });
            console.log("login Successfully");
       }else{
            res.status(401).json({message:'Invalid Credential,since Password Does not match'})
       }

    }else{
      res.status(401).json({message:'Invalid Credential,since User Not Found,SignUp to Login plz'})
    }
})



const { MongoClient, ServerApiVersion,ObjectId } = require('mongodb');
const uri = "mongodb+srv://dharanisri3011:dharani1234@cluster0.lls3xcx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptilons object to set the Stable API version


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    
    
    const colorcollection=client.db("new").collection("message")

    app.post("/upload",async(req,res)=>{
        const data=req.body
        const result= await colorcollection.insertOne(data)
        res.send(result)
    })

    app.get("/get",async( req ,res)=>{  
       const data= colorcollection.find();
        const array=await data.toArray()
         res.send(array)

    })

    app.get("/getone/:id",async(req,res)=>{
       const id=req.params.id
       const ob={_id:new ObjectId(id)}
       const data= await colorcollection.findOne(ob)
       res.send(data)
    })

    app.delete("/remove/:id",async(req,res)=>{
        const id=req.params.id
       const ob={_id:new ObjectId(id)}
       const data= await colorcollection.deleteOne(ob)
       res.send(data)
    })
        
  app.patch("/edit/:id",async(req,res)=>{
      const id=req.params.id

        const ob={_id:new ObjectId(id)}

      const editdata=req.body

      const updatedata={
        $set:{
          ...editdata
        }
      }
      const options={upsert:true}

       const data= await colorcollection.updateOne(ob,updatedata,options)
       res.send(data)

    })

    const treecollection=client.db("new").collection("feed")

     app.post("/feedback",async(req,res)=>{
        const data=req.body
        const result= await treecollection.insertOne(data)
        res.send(result)
    })
  
     app.get("/getfeedback",async(req,res)=>{
         const data= treecollection.find();
        const array=await data.toArray()
        res.send(array)
    })





 const Dharanicollection=client.db("new").collection("sri")

    app.post("/address",async(req,res)=>{    
        const data=req.body
        const result= await Dharanicollection.insertOne(data)
      
        res.send(result)
    })
  
     app.get("/getaddress",async(req,res)=>{
         const data= Dharanicollection.find();
        const array=await data.toArray()
        res.send(array)
     })
      app.get("/getoneaddress/:id",async(req,res)=>{
       const id=req.params.id
       const ob={_id:new ObjectId(id)}
       const data= await Dharanicollection.findOne(ob)
       res.send(data)
    })
      app.delete("/deleteaddress/:id",async(req,res)=>{
       console.log("Delete Students data in backend")

        const id=req.params.id
       const ob={_id:new ObjectId(id)}
       const data= await Dharanicollection.deleteOne(ob)
       res.send(data)
    })
    app.patch("/feededit/:id",async(req,res)=>{
      const id=req.params.id


        const ob={_id:new ObjectId(id)}

      const editdata=req.body

      const updatedata={
        $set:{
          ...editdata
        }
      }
      const options={upsert:true}

       const data= await Dharanicollection.updateOne(ob,updatedata,options)
       res.send(data)

    })




 const shobanacollection=client.db("power").collection("code")

    app.post("/move",async(req,res)=>{    
        const data=req.body
        const result= await shobanacollection.insertOne(data)
        res.send(result)
    })
  
     app.get("/fire",async(req,res)=>{
         const data= shobanacollection.find();
        const array=await data.toArray()
        res.send(array)
     })
      app.get("/useone/:id",async(req,res)=>{
       const id=req.params.id
       const ob={_id:new ObjectId(id)}
       const data= await shobanacollection.findOne(ob)
       res.send(data)
    })
      app.delete("/usee/:id",async(req,res)=>{
       console.log("Delete Students data in backend")

        const id=req.params.id
       const ob={_id:new ObjectId(id)}
       const data= await shobanacollection.deleteOne(ob)
       res.send(data)
    })
    app.patch("/current/:id",async(req,res)=>{
      const id=req.params.id


        const ob={_id:new ObjectId(id)}

      const editdata=req.body

      const updatedata={
        $set:{
          ...editdata
        }           
      }
      const options={upsert:true}

       const data= await shobanacollection.updateOne(ob,updatedata,options)
       res.send(data)

    })


     



    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port,()=>{
    console.log("Server is running on port no 7000")
})

