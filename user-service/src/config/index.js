require('dotenv').config();

const config = {
    PORT: process.env.PORT || 3000,
    SERVICE_NAME: process.env.SERVICE_NAME || 'user-service',
    REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
};

module.exports = { config };
