/**
 * @file     app.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     September 22 2026
 * @brief    Server Configuration, includes imports, routes and init
 */

//=====================[ Imports ]==========================

const PORT = 8080;                                  // Define the port number for the server
var express = require('express');                   // Import the Express framework
var app = express();                                // Create an instance of the Express application
app.set('view engine', 'ejs')                       // Set the view engine to EJS for rendering templates
app.set('views', './views');                        // Set the directory for view templates
app.use(express.static('./public'));                // Serve static files from the 'public' directory
app.use(express.json());                            // Middleware to parse incoming JSON requests
app.use(express.urlencoded({ extended: false }));   // Middleware to parse incoming URL-encoded requests

//=====================[ CAMERA STREAMING (developped by GPT-6 Luna)]==========================
const { spawn } = require("node:child_process");
const { mkdirSync } = require("node:fs");

require("dotenv").config();// Load environment variables from a .env file
const cameraUrl = process.env.CAMERA_RTSP_URL;// get camera URL from .env file

if (cameraUrl) {
    mkdirSync("camera-stream", { recursive: true });

    const ffmpeg = spawn("ffmpeg", [
        "-hide_banner", "-loglevel", "error", "-nostdin", "-y",
        "-rtsp_transport", "tcp", "-i", cameraUrl,
        "-an", "-c:v", "libx264", "-preset", "veryfast",
        "-pix_fmt", "yuv420p",
        "-force_key_frames", "expr:gte(t,n_forced*2)",
        "-f", "hls", "-hls_time", "2", "-hls_list_size", "4",
        "-hls_flags", "delete_segments",
        "camera-stream/live.m3u8"
    ], { stdio: "ignore", windowsHide: true });

    ffmpeg.on("error", (err) => {
        console.error("Could not start FFmpeg:", err.code);
    });

    ffmpeg.on("exit", (code) => {
        if (code) console.error("FFmpeg stopped with exit code", code);
    });

    process.on("exit", () => ffmpeg.kill());
}

//=====================[ Session Configuration ]==========================

const session = require('cookie-session');

// Activate cookie-session
app.use(session({
    secret: 'todotopsecret',
    maxAge: 24 * 60 * 60 * 1000
}));

// Initialize user session
app.use(function (req, res, next) {

    if (typeof req.session.user === 'undefined') {
        req.session.user = {
            ID: 0,
            login: '',
            accessLevel: 0
        };
    }
    res.locals.currentUser = req.session?.user || null;
    next();
});

app.use(function (req, res, next) {
    res.locals.accessLevel = Number(req.session?.user?.accessLevel) || 0;
    next();
});
//=====================[ ROUTES ]=================================

app.use(require('./routes/index'));                 // Use the routes defined in the 'index' module
app.use(require('./routes/greeting'));              // Use the routes defined in the 'greeting' module
app.use(require('./routes/states'));                // Use the routes defined in the 'states' module
app.use(require('./routes/command'));               // Use the routes defined in the 'command' module
app.use(require('./routes/mixer'));                 // Use the routes defined in the 'mixer' module
app.use(require('./routes/camera'));                // Use the routes defined in the 'camera' module
app.use(require('./routes/editAlarms'));            // Use the routes defined in the 'editAlarms' module
app.use(require('./routes/journal'));               // Use the routes defined in the 'journal' module
app.use(require('./routes/adminEdit'));             // Use the routes defined in the 'adminEdit' module
app.use(require('./routes/editUser'));             // Use the routes defined in the 'editUser' module
app.use(require('./routes/editAccess'));             // Use the routes defined in the 'editAccess' module
app.use(require('./routes/editPassword'));             // Use the routes defined in the 'editPassword' module
app.use(require('./routes/contacts'));              // Use the routes defined in the 'contacts' module

app.use("/camera", express.static("camera-stream"));// Serve the camera stream files statically from the 'camera-stream' directory

app.use(function (req, res, next) {                 // 404 handler
    res.status(404)
    res.render("pages/404.ejs");
});

//===================[ SERVER INIT ]===============================
// Start the server
let server = app.listen(PORT, function () {
    console.log('Server launched on port ' + PORT);
});

const mqttHandler = require('./config/mqttHandler');
mqttHandler(server);//pass server object to mqttHandler so it can use socket.io for the server

//Errors
app.use(function (err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // render the error page
    res.status(err.status || 500);
    res.render('error');
});

module.exports = { app: app };

//=====================[ End of File ]==========================