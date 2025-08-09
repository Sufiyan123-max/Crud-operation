let express = require('express');
var mongoose = require('mongoose');

const enquiryRoutes = require('./App/routes/web/enquiryRoutes');
require('dotenv').config();
//Connect to MongoDB
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connected to MongoDb");
})
let app = express();
app.use(express.json());
app.use("/web/api/enquiry",enquiryRoutes)
//http://localhost:8000/web/api/enquiry/enquiry-insert
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connected to MongoDb");
    app.listen(process.env.PORT,()=>{
        console.log("Server is running on port "+process.env.PORT);
    })
})