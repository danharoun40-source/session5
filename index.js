const express = require("express");

const coureRouter = require("./routes/course-routes");

const app = express();
app.use(express.json());
app.use("/api/v1/courses" , coureRouter);

app.listen(5000 , ()=>{
    console.log(`server listening on port 5000`);
});