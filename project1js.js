import express from "express";
import axios from "axios";
import mongoose from "mongoose";

const app = express();
const PORT = 3000;
const API_KEY = "?key=3c21d850-6f7f-4ab9-b09d-90e0f1bddcca"
const url = "https://www.dictionaryapi.com/api/v3/references/collegiate/json/"
var currword = "heart"
const url2 = "https://www.merriam-webster.com/assets/mw/static/art/dict/"
app.get("/", (req, res)=>{
    res.sendFile("/Users/willame_01/Desktop/newproj/project1.html");
});

app.post("/", (req, res) => {
  //res.status(200).send(" API is running");
  var currword = "heart"
  axios
      .get(url+currword+API_KEY, {
        "url":{url}

      })
      .then(response => {
        var views = response.data[0].def[0].sseq[0][0][1].dt[0][1]

        res.send(views + "<br>" +url2+response.data[0].art.artid + ".gif") // <= send data to the client
      })
      .catch(err => {
        console.log(err)
        res.send({ err }) // <= send error
      })
});


app.listen(PORT, () => {
  console.log(`Running on ${PORT}`);
});
