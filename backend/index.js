//imports
const express = require('express')
require('./connection')
var emp = require('./models/emp')
var cors = require('cors')

//initialize
const app = express()
var port = 3000

//middleware
app.use(cors())
app.use(express.json())

//routes
app.get('/', (req, res) => {
    res.send('hello world')
})

app.post('/add', async (req, res) => {
    try {
        await emp(req.body).save()
        res.send('Data Saved!')
    } catch (error) {
        console(error)
    }
})

app.get('/view', async (req, res) => {
    try {
        var data = await emp.find()
        res.send(data)
    } catch (error) {
        console.log(error)
    }
})

app.delete('/delete/:id', async (req, res) => {
    await emp.findByIdAndDelete(req.params.id)
    res.send("Data Deleted")
})

app.put('/update/:id', async (req, res) => {
    await emp.findByIdAndUpdate(req.params.id, req.body)
    res.send("Data Updated", req.body)
})

//ports
app.listen(port, () => {
    console.log(`port running on http://localhost:${port}`)
}) 