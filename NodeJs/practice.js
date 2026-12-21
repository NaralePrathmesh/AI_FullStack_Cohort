import http from 'http'

const app=http.createServer((req,res)=>{

    if (req.url==='/'){
    res.writeHead(200, {"Content-Type":'html/text'})
    console.log('Server is running')

    res.write('Instagram Home Page..')

    res.end()
    }

    else (req.url==='/about'){
    res.writeHead(200, {"Content-Type":'html/text'})
    console.log('Server is running')

    res.write('Instagram About Page..')

    res.end()
    }

})

const PORT=3000
const HOST='127.0.0.1'

res.listen(()=>{
    res.write(`your ${HOST} is running on ${PORT} `)
})