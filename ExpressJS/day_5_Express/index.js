const express = require('express')

const app=express()

const path=`<a href='/'>Home Page</a>
            <a href='/about'>About Us Page</a>
`

app.get('/',(req,res)=>{
    res.send(path+"welcome to home page ")
})

app.get('/about',(req,res)=>{
    res.send(path+"welcome to about us page ")
})

const PORT=3000
const HOST='127.0.0.1'

app.listen(PORT,HOST,()=>{
    console.log(`server is running on ...http:// ${HOST} : ${PORT}/`)
})
