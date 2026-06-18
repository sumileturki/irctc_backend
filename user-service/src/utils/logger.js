const { config } = require('../config');

const formatMessage = (level, message) => {
    return `[${new Date().toISOString()}] [${level}] [${config.SERVICE_NAME}]: ${message}`;
};

const logger = {
    info: (message, ...args) => console.log(formatMessage('info', message), ...args),
    error: (message, ...args) => console.error(formatMessage('error', message), ...args),
    debug: (message, ...args) => console.debug(formatMessage('debug', message), ...args),
    warn: (message, ...args)=> console.warn(formatMessage('warn', message), ...args)
};

module.exports = logger;
