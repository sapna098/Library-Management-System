const express = require("express")
const {books} = require("../data/books.json")
const {users} = require("../data/users.json")

const router = express.Router()

//GET: Get all the books in the system
router.get("/",(req,res)=>{
    res.status(200).json({
        success: true,
        data: books
    })
})

//GET: Get a book by their id
router.get("/:id",(req,res)=>{
    const {id} = req.params
    const book = books.find((each)=>each.id === id)
    if(!book){
        return res.status(404).json({
            success: false,
            message: `the book id of ${id} is not found`
        })
    }
    res.status(200).json({
        success: true,
        data: book
    })
})

//POST: Add a new book to the system
router.post("/",(req,res)=>{

    const {id,name,author,genre,price,publisher} = req.body

    if(!id || !name || !author || !genre || !price ||!publisher){
        return res.status(400).json({
            success: false,
            message: "Please fill the required fields"
        })
    }

    const book = books.find((each)=>each.id === id)
    if(book){
        return res.status(409).json({
            success: false,
            message: `User already found with id: ${id}`
        })
    }

    books.push({id,name,author,genre,price,publisher})

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: {id,name,author,genre,price,publisher}
    })
})

//PUT: Update the book by their id
router.put("/:id",(req,res)=>{
    const {id} = req.params
    const {data} = req.body

    const book = books.find((each)=>each.id===id)

    if(!book){
        return res.status(404).json({
            success: false,
            message: `user not found for id:${id}`
        })
    }

    const updatedBooksData = books.map((each)=>{
        if(each.id===id){
            return{
            ...each,
            ...data
        }
        }
        return each
    })
    res.status(200).json({
        success: true,
        data: updatedBooksData,
        message: "User updated successfully"
    })
})

//DELETE: Delete a book by their id
router.delete("/:id",(req,res)=>{
    const {id} = req.params

    const book = books.find((each)=>each.id===id)
    if(!book){
        return res.status(404).json({
            success: false,
            message: `User not found for id: ${id}`
        })
    }

    const deletedData = books.filter((each)=>each.id !== id)
    // Another method
    // const index = books.indexOf(book)
    // books.splice(index,1)
    res.status(200).json({
        success: true,
        data: deletedData,
        message: `User with id ${id} deleted successgully`
    })
})

//GET: Get all the issued books
router.get("/issued/for-user",(req,res)=>{
    const usersWithIssuedBooks = users.filter((each)=>{
        if(each.issuedBook){
            return each
        }
    })
    const issuedBooks =[]

    usersWithIssuedBooks.forEach((each)=>{
        const book = books.find((book)=>book.id === each.issuedBook)

        book.issuedBy = each.name
        book.issuedDate = each.issuedDate
        book.returnDate = each.returnDate

        issuedBooks.push(book)
    })
    if(!issuedBooks === 0){
        return res.status(404).json({
            success: false,
            message: "no issued books yet"
        })
    }
    res.status(200).json({
        success: true,
        data: issuedBooks
    })
})
module.exports = router