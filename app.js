const express = require("express");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/people/", (req, res) => {
    const { start = 0, end = 200, search } = req.query; 
    const limit = Math.min(end - start, 200); 
    const args = [parseInt(start), parseInt(limit)];
    let query = "Select * from people Limit ?,?";
    console.log(query);
    db.query(query, args, (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send({ error: "DB Error" });
        } else {
            const response = {
                start: start,
                limit: limit,
                num_records: results.length,
                records: results,
            };
            res.send(response);
        }
    });
});

app.get("/people/:id", (req, res) => {
    const playerID = req.params.id

    let query = "Select * from people where playerID = ?";
    console.log(query);
    db.query(query, [playerID], (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send({ error: "DB Error" });
        } else {
            const response = {
                num_records: results.length,
                records: results,
            };
            res.send(response);
        }
    });
});

app.get("/batting", (req, res) => {

    const { start = 0, end = 200,minavg,playerid } = req.query; 
    const limit = Math.min(end - start, 200); 
    const args = [parseInt(start), parseInt(limit)];
    let query
    if (minavg & playerid){
        args.splice(0,0, minavg)
        args.splice(1,0, playerid)

        query = "SELECT b.playerID, p.nameFirst, p.nameLast, b.yearID, b.teamID, b.HR, b.SB, b.AB, b.H FROM Batting b INNER JOIN People p ON b.playerID = p.playerID where AB>0 and  H/AB > ? and b.playerID = ?     ORDER BY b.playerID Limit ?,?;   ";
    }else if (minavg) {
        args.splice(0,0, minavg)
        query = "SELECT b.playerID, p.nameFirst, p.nameLast, b.yearID, b.teamID, b.HR, b.SB, b.AB, b.H FROM Batting b INNER JOIN People p ON b.playerID = p.playerID where AB>0 and  H/AB > ?   ORDER BY b.playerID Limit ?,?;   ";
    }else if (playerid){
        args.splice(0,0, playerid)
        query = "SELECT b.playerID, p.nameFirst, p.nameLast, b.yearID, b.teamID, b.HR, b.SB, b.AB, b.H FROM Batting b INNER JOIN People p ON b.playerID = p.playerID where b.playerID = ?  ORDER BY b.playerID Limit ?,?;   "
    }
    console.log(query);
    db.query(query, args, (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send({ error: "DB Error" });
        } else {
            const response = {
                start: start,
                limit: limit,
                num_records: results.length,
                records: results,
            };
            res.send(response);
        }
    });
});



app.listen(PORT, ()=>{
    console.log(`Listening at https://localhost:${PORT}`)
})