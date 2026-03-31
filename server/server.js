const app = require('../server/src/app')
const connectDB = require('../server/src/db/db')


// const PORT = process.env.PORT || 3000
async function startServer(){
    await connectDB();
    app.listen(3000, ()=>{
        console.log(`server running on port 3000` )
    })
}
startServer();