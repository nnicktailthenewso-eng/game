const socket = io();

const players = {};

socket.on("connect", () => {
    console.log("เชื่อมต่อเซิร์ฟเวอร์สำเร็จ");
});

socket.on("playerCount", (count) => {
    document.getElementById("players").textContent = count;
});

socket.on("yourID", (id) => {
    document.getElementById("myID").textContent = id;
});

document.addEventListener("mousemove", (event) => {

    socket.emit("mouseMove", {
        x: event.clientX,
        y: event.clientY
    });

});

socket.on("playerMove", (data) => {

    if (!players[data.id]) {

        const player = document.createElement("div");

        player.className = "player";

        document.body.appendChild(player);

        players[data.id] = player;
    }

    players[data.id].style.left = data.x + "px";
    players[data.id].style.top = data.y + "px";

});

socket.on("removePlayer", (id) => {

    if (players[id]) {
        players[id].remove();
        delete players[id];
    }

});