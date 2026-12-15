/**
 * @file     mqttHandler.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     October 10 2026
 * @brief    handles incoming mqtt messages from the RAM Pannel
 */

const mqttClient = require('./mqttClient');
const { setLight, setColor} = require("./hue");

module.exports = function (server) {

    const io = require('socket.io')(server);

    //===================[ INIT ]====================

    mqttClient.on("connect", function () {

        mqttClient.subscribe("RAM/PANNEAU/ETATS/#");
        mqttClient.subscribe("RAM/POWERMETER/ETATS/#");
        mqttClient.subscribe("RAM/ALARMES/ETATS/#");
        mqttClient.subscribe("RAM/BALANCE/ETATS/#");
        mqttClient.subscribe("RAM/MELANGEUR/ETATS/#");

        console.log("MQTT connected");
    });

    //=================[ READ ]====================

    //READ ============>> [ RAM Panel ===(MQTT)===> Server(RECIEVED)]
    mqttClient.on("message", function (topic, message) {

        //READ ===========>> [ SERVER(SEND) ===(socket)===> Client ]
        if (topic.startsWith("RAM/PANNEAU/ETATS/") || topic.startsWith("RAM/POWERMETER/ETATS/")
            || topic.startsWith("RAM/ALARMES/ETATS/") || topic.startsWith("RAM/BALANCE/ETATS/")
            || topic.startsWith("RAM/MELANGEUR/ETATS/")) {
            io.emit("ramRead", {                //received by scripts.ejs
                topic: topic.split("/").pop(),
                data: message.toString()
            });
        }
    });

    //====================[ WRITE ]=========================

    io.on("connection", function (socket) {

        //WRITE ===========> [ Client ===(socket)===> Server(RECEIVED)]
        socket.on("ramWrite", function (data) {

            //WRITE ===========> [ Server(SEND) ===(MQTT)===> RAM Panel]
            mqttClient.publish("RAM/PANNEAU/CMD/" + data.command, data.value);
        });

        socket.on("alarmWrite", function (data) {

            //WRITE ===========> [ Server(SEND) ===(MQTT)===> RAM Panel]
            mqttClient.publish("RAM/ALARMES/CMD/" + data.command, data.value);
        });

        socket.on("mixerWrite", function (data) {

            //WRITE ===========> [ Server(SEND) ===(MQTT)===> RAM Panel]
            mqttClient.publish("RAM/MELANGEUR/CMD/" + data.command, data.value);
        });

        socket.on("write", function (data) {

            //WRITE ===========> [ Server(SEND) ===(MQTT)===> RAM Panel]
            mqttClient.publish("RAM/" + data.command, data.value);
        });

        socket.on("hueWrite", (light, state) => {
            setLight(light, state);
        });

        socket.on("hueColor", (light, color) => {
            setColor(light, color);
        });
    });

    //================[ ERROR HANDLING ]=====================
    mqttClient.on("error", function (err) {
        console.error('MQTT client error:', err.message);
    });
};
//=====================[ End of File ]==========================