const express = require("express");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const { config } = require("./config");
const logger = require("./utils/logger");
const { corsMiddleware } = require("./middlewares/cors.middleware");
const { reqLogger } = require("./middlewares/req-logger.middleware");
const { errorHandler } = require("./middlewares/error.middleware");

const app = express();

app.use(helmet());
app.use(cookieParser());
app.use(express.json());
app.use(corsMiddleware);
app.use(reqLogger);

app.get("/", (req, res) => {
  res.send("User Service is running");
});

app.get("/health", (req, res) => {
  res.status(200).json({
     message: "User Service is healthy",
      });
});


app.use(errorHandler);

const startServer = async()=>{
    try{
        const server = app.listen(config.PORT, ()=>{
            logger.info(
                `${config.SERVICE_NAME} is running on ${config.PORT}`
            )
        })
    }
    catch(error){
        logger.error("Failed to start Server", error);
        process.exit(1)
    }
}

startServer();