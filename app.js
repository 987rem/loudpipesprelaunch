const express = require('express');
const path = require('path');
const ejsMate = require('ejs-mate');
const helmet = require('helmet');

const app = express();

app.use(helmet())

app.engine('ejs', ejsMate)
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.get('/', (req, res) => {
    res.render('home')
});

app.get('/gallery', (req, res) => {
    res.render('gallery')
})

app.get('/timeline', (req, res) => {
    res.render('timeline')
})

app.get('/contact', (req, res) => {
    res.render('contact')
})

app.listen(3000, () => {
    console.log('open on port 3000')
})