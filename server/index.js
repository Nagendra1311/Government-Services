// import modules
const express = require('express')
const Routes = require('./routes/route')
const Connection = require('./db/database')
const cors = require('cors')
const path = require('path')
const bodyParser = require('body-parser')

// app express
const app = express();

app.use(bodyParser.json({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));

// middleWare
app.use(cors())


// static file serve
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', Routes)


//PORT
const PORT = process.env.PORT || 8000;


// listerining
app.listen(PORT, () => {
    console.log(`Server is Listerning on Port no ${PORT}`);
})
Connection()
