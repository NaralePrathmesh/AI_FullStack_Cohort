// module - Module means a block of code that we can reuse to perform a particular task.

// 1.User-define Module -
    // Modules that we create ourselves according to our project requirements.
    // We can create our own functions and use them in another file.



// 2. Build-In Module -
    // Modules that are already provided by Node.js. We don't need to install them separately.
    // We can directly import and use them.

// 3. Third-Party Module -
    // Modules created by other developers and made available for us to use in our projects.
    // We usually install them using the NPM (Node Package Manager)



// 1.User-define Module

import http, { createServer } from 'http'
import { add } from './day_3_user_define_module.js'


const app=createServer((req,res)=>{

    res.write(String(add(10,30)))
    res.write(' is the Addition')
    console.log('User define Module...')

    res.end()
})

app.listen(3000,()=>{
    console.log("User define module")
})
