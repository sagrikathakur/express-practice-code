import express from 'express';

const app = express();


const port = 3000;

// middleware//
app.use((req, res, next) => {
  console.log("Request received:", req.method, req.url);
  next();
})



// routes//
app.get('/', (req, res) => {
  res.send("HELLO WORLD")
});
app.get('/about', (req, res) => {
  res.send('hi i am sending a response from about page')
});
app.get('/contact', (req, res) => {
  res.json({
    name: 'sagrika thakur',
    age: 45,
    city: 'Pune'
  })
});
app.get('/time', (req, res) => {
  res.send(new Date().toDateString())
});
app.get('/greet/:name', (req, res) => {
  res.send(`hello my cutiee ${req.params.name}`)
});



// listening//

app.listen(port, () => {
  console.log(`server is running on port ${port}`)
})