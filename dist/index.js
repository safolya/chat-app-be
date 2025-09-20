"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const ws = new ws_1.WebSocketServer({ port: 3000 });
let allSocket = [];
ws.on("connection", (socket) => {
    console.log("user connected #");
    //when user join a room
    socket.on("message", (message) => {
        //@ts-ignore
        console.log(JSON.parse(message).payload.roomId);
        //@ts-ignore
        const parsedMessage = JSON.parse(message);
        if (parsedMessage.type === "join") {
            console.log("user connected room" + parsedMessage.payload.roomId);
            allSocket.push({
                socket,
                room: parsedMessage.payload.roomId
            });
        }
        if (parsedMessage.type === "chat") {
            console.log("user wants to send a message");
            let currUserroom = null;
            for (let i = 0; i < allSocket.length; i++) {
                //@ts-ignore
                if (allSocket[i]?.socket === socket) {
                    currUserroom = allSocket[i]?.room;
                }
            }
            for (let i = 0; i < allSocket.length; i++) {
                if (allSocket[i]?.room === currUserroom) {
                    allSocket[i]?.socket.send(parsedMessage.payload.message);
                }
            }
        }
    });
});
//# sourceMappingURL=index.js.map