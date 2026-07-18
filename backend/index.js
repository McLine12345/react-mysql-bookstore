import express from "express" 
import mysql from "mysql2" 
import cors from "cors"


const app = express()
const db =  mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "mysql11111111",
    database: "test"
})

app.use(express.json())
app.use(cors())

app.get("/", (req, res) => {
    res.json("hello this is the backend")
})

app.delete("/book/:id", (req, res) => {
    const bookId = req.params.id;
    const q = "DELETE FROM book WHERE id = ?"
    db.query(q, [bookId], (err, data) => {
        if (err) return res.json(err);
        return res.json("Book has been deleted succesfully.")
    })
})


app.put("/book/:id", (req, res) => {
    const bookId = req.params.id;
    const q = "UPDATE book SET  `title` = ? , `desc` = ?, `price` = ?, `cover` = ? WHERE id = ?"
    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover
    ]
    db.query(q, [... values, bookId], (err, data) => {
        if (err) return res.json(err);
        return res.json("Book has been updated succesfully.")
    })
})

app.get("/books", (req, res) => {
    const q = "SELECT * FROM book"
    db.query(q, (err, data) => {
        if (err) return res.json(err)
        return res.json(data)
    })
})

app.post("/books", (req, res) => {
    const q = "INSERT INTO book (`title`, `desc`, `price`, `cover`) VALUES (?)"
    const values = [
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover
    ]
    db.query(q, [values], (err, data) => {
        if (err) return res.json(err)
        return res.json("book has been created")
    })
})

app.listen(8800, () => {
    console.log("Connected to backend")
})