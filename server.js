const express = require('express');
const socket = require('socket.io');

const app = express();
const tasks = [];

const server = app.listen(process.env.PORT || 8000, () => {
  console.log('Server is running...');
});

app.use((req, res) => {
  res.status(404).send({ message: 'Not found...' });
})

const io = socket(server);

io.on('connection', (socket) => {
  console.log('New client! Its id – ' + socket.id);
  socket.emit("updateData", tasks);
  socket.on("addTask", (task) => {
    tasks.push(task);
    socket.broadcast.emit("addTask", task);
  });
   socket.on("removeTask", (taskId) => {
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index !== -1) {
      tasks.splice(index, 1);
    }
    socket.broadcast.emit("removeTask", taskId);
  });
});