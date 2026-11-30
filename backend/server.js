
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const transactionRoutes = require('./routes/transactionRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: 'http://localhost:4200'
}));
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Finance Manager API funcionando!'
    });
});

app.use('/api/transactions', transactionRoutes);

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
}

startServer();
