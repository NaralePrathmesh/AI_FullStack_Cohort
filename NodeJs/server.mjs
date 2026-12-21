// const http=require('http')
import http from 'http'

const app=http.createServer((request,response)=>{
    console.log("Hello Welcome To  NodeJS Server on  Terminal")
    response.write('Welcome to NodeJS Server')

    // you should end the response
    response.end()
})

// you must listen response on a specific port number
app.listen(5000)