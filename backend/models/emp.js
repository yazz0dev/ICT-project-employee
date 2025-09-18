const mongoose = require('mongoose')

var schema = mongoose.Schema(
    {
        Name: String,
        Age: Number,
        Dept: String,
        Salary: Number
    }
) 

var EmpModel = mongoose.model("emp",schema)

module.exports=EmpModel