const express = require("express");

const app = express();

app.listen(8080, () => {
    console.log(`SERVER IS LISTENING TO PORT: http://localhost:8080`);
})

app.use((req, res) => {
    res.send("HELLO FROM SERVER")
})
