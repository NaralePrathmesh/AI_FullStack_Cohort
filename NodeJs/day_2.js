import http from 'http'

const app = http.createServer((req, res) => {

    // to highlight html tags we need to set function
    res.writeHead(200,{"content-type":"text/html"})

    console.log("Server Running...")

    res.write('<h1>Server Running........</h1>')
    res.write('<h2>Server stop......</h2>')

    res.end()
})

app.listen(3000,()=>{
    console.log('Server is Up...')
})




// nodemon - It is package that server restart automatically
// writeHead() - to highlight html tags we need to set function