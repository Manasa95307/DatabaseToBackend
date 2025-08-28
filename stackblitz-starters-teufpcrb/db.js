const mongoose = require('mongoose')
const connectString = 'mongodb://localhost:27017/Kalviumdb'
mongoose.connect(connectString, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(()=>{
    console.log("mongodb is running successfullty")
})
.catch(err => {
    console.log(err)
})