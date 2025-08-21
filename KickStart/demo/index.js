let express = require("express");
let app = express();

let hash = "#";
let pyramid = "";
function pyr() 
{

    for(let i = 1; i <= 5; i++) 
    {
        
        for(let j = 1; j <= i; j++) 
        {
            pyramid = pyramid + j + " ";
        }
        pyramid = pyramid + "<br>";

    }
    return(pyramid);

}

app.get("/user", (req, res) => {

    return res.send("<h1>"+pyr()+"</h1>");

});

app.listen(3001, () => { console.log("Activated........."); });