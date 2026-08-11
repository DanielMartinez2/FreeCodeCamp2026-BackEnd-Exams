import http from "http";
import fs from "fs";
import { WebSocket, WebSocketServer } from "ws";

const PORT = 3001;

const server = http.createServer((req, res) => {
  let filePath;
  let contentType;

  if (req.url === "/script.js") {
    filePath = "./public/script.js";
    contentType = "text/javascript";
  } else {
    filePath = "./public/index.html";
    contentType = "text/html";
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end("Error loading file");
      return;
    }

    res.writeHead(200, {
      "Content-Type": contentType,
    });

    res.end(data);
  });
});

const wss = new WebSocketServer({ server });

wss.on("connection", (socket, req) => {
  console.log("Client connected");

  const username = new URL(
    req.url,
    "http://localhost"
  ).searchParams.get("username");
  
  const joinMessage = {
    type: "system",
    text: `${username} joined`,
  };

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(joinMessage));
    }
  });

  socket.on("message", (message) => {
    const parsed = JSON.parse(message.toString());

    const chatMessage = {
      type: "chat",
      username: parsed.username,
      text: parsed.text,
    };

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(chatMessage));
      }
    });
  });

  socket.on("close", () => {
    console.log("Client disconnected");
    const leaveMessage = {
      type: "system",
      text: `${username} left`,
    };

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(leaveMessage));
      }
    });
  });
});

server.listen(PORT, () => {
  console.log("Chat server running at http://localhost:3001");
});