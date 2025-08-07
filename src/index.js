const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const killPort = require('kill-port');
const path = require('path');
const itemsRouter = require('./routes/items');
const statsRouter = require('./routes/stats');
const apitestRouter = require('./routes/apitest');
const { initRuntimeConfig } = require('./config/runtimeConfig');
require('dotenv').config();

const app = express();
const PORT = parseInt(process.env.PORT, 10) || 3001;

// Middleware
app.use(cors({ origin: `http://localhost:${PORT}` }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.json({
        message: 'Assessment API Server Running!',
        status: 'success',
        endpoints: [
            '/api/items',
            '/api/stats', 
            '/api/Noahapitest'
        ],
        port: PORT
    });
});

// Routes
app.use('/api/items', itemsRouter);
app.use('/api/stats', statsRouter);
app.use('/api/Noahapitest', apitestRouter )

/**
 * @route    [HTTP_METHOD] /api/endpoint
 * @desc     [Short summary of what this endpoint does, e.g., Reads or sets value in smart contract]
 * @author   [Your Name]
 * @access   [public/private/auth-required]
 * @param    {Request}  req  - Express request object. [Describe relevant body/query/params fields]
 * @param    {Response} res  - Express response object.
 * @returns  {JSON}          [Describe the JSON structure returned]
 * @throws   [Error conditions, e.g., 400 on invalid input, 500 on contract failure]
 *
 * @example
 * // Example request
 * curl -X POST http://localhost:3001/contract/value -H "Content-Type: application/json" -d '{"value": 42}'
 *
 * // Example response
 * {
 *   "message": "Value updated",
 *   "txHash": "0x..."
 * }
 */

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static('client/build'));
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
    });
}

const startServer = async () => {
    try {
        await initRuntimeConfig();
        
        app.listen(PORT, () => {
            console.log(`✅ Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start:', error);
    }
};

const safeStart = async () => {
    try {
        await killPort(PORT, 'tcp').catch(() => {});
        await initRuntimeConfig();
        
        app.listen(PORT, () => {
            console.log(`✅ Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start:', error);
    }
};

startServer(PORT);