const {createLogger, format, transports}= require('winston');
const path = require('path');

const logFormat = format.combine(
   format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),

    format.printf(({timestamp, level, message, stack})=>{
        return `${timestamp} [${level.toLowerCase()}]: ${stack || message}`;
    })
);

const Logger = createLogger({
    level:'info',
    format: logFormat,
    transports: [
        new transports.File({
            filename: path.join(__dirname, '../logs/error.log'),
        }),
        new transports.File({
            filename: path.join(__dirname, '../logs/combined.log')
        }),
    ]
});

if (process.env.NODE_ENV !== 'production') {
    Logger.add(new transports.Console({
        format: format.combine(
            format.colorize(),
            logFormat
        )
    }));
}

module.exports = Logger;