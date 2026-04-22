
// app me server create karthe he

const express = require("express")

const app = express()

app.use(express.json())

const notes =[]
//post/notes

app.post("/notes",(req,res) =>{
    console.log(req.body)
    notes.push(req.body)
    console.log(notes)

    res.send("note created")
})

app.get("/notes",(req,res) =>{
    res.send(notes)
})

//delete/notes/index number

// app.delete("/notes/:index",(req,res) =>{
//     console.log(req.params.index)
// })

app.delete("/notes/:index",(req,res) => {
    delete notes[req.params.index]

    res.send("notes succesfully deleted")
})

//patch ek title or descrption ko updfate kartahe  

app.patch("/notes/:index",(req,res) =>{

    notes[req.params.index].description =req.body.description

    res.send("description updated successfully") 
})



module.exports = app