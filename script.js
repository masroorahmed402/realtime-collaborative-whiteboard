const socket = io();

let roomId = null;

const joinScreen = document.getElementById("joinScreen");
const whiteboardScreen = document.getElementById("whiteboardScreen");
const roomInput = document.getElementById("roomInput");
const joinBtn = document.getElementById("joinBtn");
const roomName = document.getElementById("roomName");
const undoBtn = document.getElementById("undoBtn");
const saveBtn = document.getElementById("saveBtn");
let history = [];

joinBtn.addEventListener("click", () => {
  const inputRoom = roomInput.value.trim();

  if (!inputRoom) {
    alert("Please enter a room name");
    return;
  }

  roomId = inputRoom;

  joinScreen.classList.add("hidden");
  whiteboardScreen.classList.remove("hidden");

  roomName.textContent = `Room: ${roomId}`;

  socket.emit("join-room", roomId);
});
const canvas = document.getElementById("whiteboard");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBtn = document.getElementById("clearBtn");

canvas.width = window.innerWidth * 0.9;
canvas.height = window.innerHeight * 0.75;

let isDrawing = false;

function startDrawing(event) {
  isDrawing = true;
  ctx.beginPath();
  ctx.moveTo(event.offsetX, event.offsetY);
}
function downloadCanvas() {
  const link = document.createElement("a");
  link.download = `whiteboard-${roomId}.png`;
  link.href = canvas.toDataURL();
  link.click();
}

function draw(event) {
  if (!isDrawing) return;

  const data = {
    x: event.offsetX,
    y: event.offsetY,
    color: colorPicker.value,
    size: brushSize.value,
    roomId: roomId
  };

  drawOnCanvas(data);
  socket.emit("draw", data);
}

function stopDrawing() {
  isDrawing = false;
  ctx.closePath();
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  socket.emit("clear", roomId);
}
function drawOnCanvas(data) {
  ctx.lineWidth = data.size;
  ctx.lineCap = "round";
  ctx.strokeStyle = data.color;

  ctx.lineTo(data.x, data.y);
  ctx.stroke();

  history.push(data);
}
function redrawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();

  history.forEach((data) => {
    ctx.lineWidth = data.size;
    ctx.lineCap = "round";
    ctx.strokeStyle = data.color;
    ctx.lineTo(data.x, data.y);
    ctx.stroke();
  });

  ctx.closePath();
}
function undoLastAction() {
  history.pop();
  redrawCanvas();
  socket.emit("undo", roomId);
}
socket.on("draw", (data) => {
  drawOnCanvas(data);
});
socket.on("undo", () => {
  history.pop();
  redrawCanvas();
});
socket.on("clear", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
socket.on("user-count", (count) => {
  document.getElementById("userCount").textContent = `Users in room: ${count}`;
});
socket.on("load-history", (history) => {
  history.forEach((data) => {
    drawOnCanvas(data);
  });
});
canvas.addEventListener("mousedown", startDrawing);
saveBtn.addEventListener("click", downloadCanvas);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("mouseleave", stopDrawing);
undoBtn.addEventListener("click", undoLastAction);
clearBtn.addEventListener("click", clearCanvas);