const functions = require('@google-cloud/functions-framework');

// Register an HTTP function with the Functions Framework that will be executed
// when you make an HTTP request to the deployed function's endpoint.
functions.http('helloHttp', (req, res) => {
  res.send('Hello World!');
});const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send('Hello from Arex!');
});

// Start server and print version 2 message
app.listen(port, () => console.log(`Example app listening on port ${port}! This is version 2.`));