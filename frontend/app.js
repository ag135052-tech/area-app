var express = require('express');
var http = require('http');
var app = express();
app.set('view engine', 'ejs');
const url = process.env.BACKEND_URL || "http://localhost:8000/api";

app.get('/', function (req, res) {
    res.redirect('/api');
});

app.get('/api', function (req, res) {
    http.get(url, function (response) {
        let body = '';
        response.setEncoding('utf8');
        response.on('data', function (chunk) {
            body += chunk;
        });
        response.on('end', function () {
            if (response.statusCode !== 200) {
                throw new Error(`Backend returned ${response.statusCode}`);
            }
            res.render('index', JSON.parse(body));
        });
    }).on('error', function (err) {
        console.log(err);
        res.status(500).json({msg: 'Internal Server Error'});
    });
});
app.listen(3000, function() {
    console.log('Server is running on port 3000');
});