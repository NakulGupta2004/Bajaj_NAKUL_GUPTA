const express = require('express');
const bfhlRoute = require('./routes/bfhl');
const healthRoute = require('./routes/health');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.use('/bfhl', bfhlRoute);
app.use('/health', healthRoute);

app.use(errorHandler);

module.exports = app;
