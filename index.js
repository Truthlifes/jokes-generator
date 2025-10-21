import express from "express";
import axios from "axios"
import bodyParser from "body-parser";
import path, {dirname} from "path";
import { fileURLToPath } from "url";
import { parseString } from "xml2js";
import YAML from "yaml";
import { handleJSON , handleXML , handleYAML  } from "./utils/parsers.js";
const app =express();
const port = 3000;
let apiUrl;
// =================================================
// Express App Configuration
// =================================================
// Set up Middlewares, view engine, and static file serving
const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));


// Render Main Page
app.get("/", (req , res) => {
    res.render("index.ejs")
})


/*
API Configurations
============================
This Part Handle the Requests We Send To API 
The End Point We Use Is (Language , BlackList , Format , Type , Search , Range , Amount)
Hint to How To Use Them ==> https://sv443.net/jokeapi/v2/#endpoints


*/


app.post("/submit" , async(req , res) => {
    /*Before Use Endpoint We Should Enter category there is three ways (one cat , many cat , all cat)
    if it is one so it's just string
    if it's many so it's array
    and for all just enough to say /Any
    */
    if(typeof(req.body.category) === "string"){
            apiUrl = `https://v2.jokeapi.dev/joke/${req.body.category}`;
    }else if(Array.isArray(req.body.category)){
            apiUrl = `https://v2.jokeapi.dev/joke/${req.body.category.join(",")}`;
    }else if(req.body.category_status === "Any"){
            apiUrl = "https://v2.jokeapi.dev/joke/Any";
    }
    
    try {
        const configs = {
            lang : req.body.language,
            blacklistFlags : req.body.blacklist,
            format : req.body.format,
            type : req.body.jokeType,
            contains : req.body.search,
            idRange : req.body.range,
            amount : req.body.amount
        }
        /*Maybe some of the filters not choosen  by user so its been undifind or nul or... 
        so we should delete them before url make our site crash
        */
        Object.keys(configs).forEach(key => {
            if(configs[key] === undefined || configs[key] === "" || configs[key] === null){
                delete configs[key];
            }
        });
        
        const response = await axios.get(apiUrl, {params: configs})
        
        let content;
        
        switch (req.body.format){
            case "json":
                content = await handleJSON(response.data);
                break;
            case "xml":
                content = await handleXML(response.data);
                break;
            case "yaml":
                content = await handleYAML(response.data);
                break;
            default:
                content = "Unsupported format selected"
        }
        
        res.render("index.ejs" , {content : content});
        }catch(error) {
            console.log(error.response.status);
            console.log(error.config?.url);
            console.log(error);
            res.render("index.ejs" , {content : "Error fetching or parsing data"})
        }
})
app.listen(port , () => {
    console.log(`server listen on port ${port}`);
    
})