const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
app.use(express.static("public"));

const server = http.createServer(app);

const wss = new WebSocket.Server({ server });

wss.on("connection", ws => {
  ws.on("message", data => {
    // Broadcast sync commands
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN && client !== ws)
        client.send(data.toString());
    });
  });
});

server.listen(3000, () => {
  console.log("Watching server at http://localhost:3000");
});
