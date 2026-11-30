const express = require('express');
const app = express();
const port = 3000;
const path = require('path'); //6
app.use('/static', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.post('/', (req, res) => {               //2
    res.send('Got a POST request');
});

app.put('/user', (req, res) => {            //3
    res.send('Got a PUT request at /user');
});

app.delete('/user', (req, res) => {
    res.send('Got a DELETE request at /user');
});

app.use(express.static('public')); //4

app.use(express.static('public')); //5
app.use(express.static('files'));


app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});
