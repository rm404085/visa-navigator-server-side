const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express();

const port = process.env.PORT || 3000;


// yiyrg1AnMJgasN8Z
// curd-01


const uri = "mongodb+srv://curd-01:yiyrg1AnMJgasN8Z@cluster0.xek05.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Middleware to log requests

app.use(cors());
app.use(express.json());

async function run() {
    try {
      // Connect the client to the server	(optional starting in v4.7)
      await client.connect();

      const apiCollection = client.db("visaDB").collection("visa");

      app.get('/api', async(req,res) => {
        const visas = await apiCollection.find().toArray();
        res.send(visas)
      })

      app.get('/api/:id', async(req,res) => {
        const id = req.params.id;
        const visa = await apiCollection.findOne({_id: new ObjectId(id)});
        res.send(visa)
      })


      app.post('/api', async(req, res) => {
        const visa = req.body;
        console.log(visa);

        const result = await apiCollection.insertOne(visa);
        res.send(result)

        
      });

      app.delete('/api/:id', async(req, res)=>{
        const id = req.params.id;
        const result = await apiCollection.deleteOne({_id: new ObjectId(id)});
        res.send(result)
      });
      
      app.put('/api/:id', async(req, res) => {
        const id = req.params.id;
        const filter = {_id: new ObjectId(id)}
        const option = {Upsert: true};
        const updatedVisa = req.body;
        const visa = {
          $set: {
            countryImage:updatedVisa.countryImage,

       countryName:updatedVisa.countryName,
       visaType:updatedVisa.visaType,
       processingTime:updatedVisa.processingTime,
       requiredDocuments:updatedVisa.requiredDocuments,
       ageRestriction:updatedVisa.ageRestriction,
       fee:updatedVisa.fee,
       validity:updatedVisa.validity,
       applicationMethod:updatedVisa.applicationMethod,
       description:updatedVisa.description



           
          }
        }
        const result = await apiCollection.updateOne(filter, visa, option);
        res.send(result);
      });
        
        
      // Send a ping to confirm a successful connection
      await client.db("admin").command({ ping: 1 });
      console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
      // Ensures that the client will close when you finish/error
      // await client.close();
    }
  }
  run().catch(console.log);

app.get('/', (req, res) =>{
    res.send('Welcome to the API!');
});

app.listen(port, ()=>{
    console.log(`Server running on port ${port}`);
});

