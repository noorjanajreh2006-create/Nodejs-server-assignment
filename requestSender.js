const http = require("http");

http.get("http://localhost:3000/api", (res) => {
    let data = "";

    res.on("data", (part) => {
        data += part;
    });

    res.on("end", () => {
        console.log(data);
    });
    
}).on("error", (err) => {
    console.log("Error:", err.message);
});