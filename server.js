const express = require('express');
const app = express();
const port = 3006;
const router = require('./src/router/router');
const userRouter = require('./src/router/userRouter');
const errorHandler = require('./src/middleware/errorHandler');

app.use(express.json());

app.use('/', router);

app.use('/users',userRouter);

app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});