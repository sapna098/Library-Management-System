const {BookModel,UserModel} = require("../models/index")
const issuedbook = require("../dtos/books-dto")

exports.getAllBooks = async(req,res) => {
    const books = await BookModel.find()
    if(books.length === 0){
        return res.status(404).json({
            success: false,
            message: "There is no book"
        })
    }
    res.status(200).json({
        success: true,
        data: books
    })
}

exports.getBookById = async(req,res) => {
    const {id} = req.params
    const book = await BookModel.findById(id)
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

}

exports.getIssuedBooks = async(req,res) => {
    const user = await UserModel.find({
        issuedBook: {$exists: true}
    }).populate("issuedBook")

    const issuedBooks = user.map((each)=>{
        return new issuedbook(each)
    })

    if(issuedBooks.length === 0){
        return res.status(404).json({
            success: false,
            message: "No Books Issued Yet"
        })
    }
    res.status(200).jason({
        success: true,
        data: issuedbooks
    })
}

exports.addNewBook = async(req,res) => {
    const {data} = req.body
    if(!data || Object.keys(data).length===0){
        return res.status(400).json({
            success: false,
            message: "Please provide the data to create a new book"
        })
    }
    await BookModel.create(data)

    const allBooks = await BookModel.find()
    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data: allBooks

    })
}

exports.updateBookById = async(req,res)=>{
    const {id} = req.params
    const {data} = req.body

    const book = await BookModel.find()
    if(!book || Object.keys(book).length === 0){
        return res.status(400).json({
            success: false,
            messgae: "Provide all the data"
        })
    }

    const updatedData = await BookModel.findOneAndUpdate(
        {_id: id},
        data,
        {new: true}
    )

    if(!updatedData){
        return res.status(404).json({
            success: false,
            message: "Book Not found"
        })
    }
    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: updatedData
    }
    )
}

exports.deleteBookById = async(req,res)=>{
    const {id} = req.params
    const book = await BookModel.findById(id)

    if(!book){
        return res.status(404).json({
            success: false,
            message: "Book not found"
        })
    }
    await BookModel.findByIdAndDelete(id)
    res.status(200).json({
        success: true,
        message: "Deleted successfully"
    })
}