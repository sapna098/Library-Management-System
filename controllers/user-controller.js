const {UserModel} = require("../models/index")

exports.getAllUsers = async(req,res) => {
    const users = await UserModel.find()
    if(!users || users.length === 0){
        return res.status(404).json({
            success: false,
            message: "There is no user"
        })
    }
    res.status(200).json({
        success: true,
        data: users
    })
}

exports.getUserById = async(req,res) => {
    const {id} = req.params
    const user = await UserModel.findById(id)
    if(!user){
        return res.status(404).json({
            success: false,
            message: `The user id of ${id} is not found`
        })
    }
    res.status(200).json({
        success: true,
        data: user
    })
}

exports.createNewUser = async(req,res) => {
    const {data} = req.body
    if(!data || Object.keys(data).length === 0){
        return res.status(400).json({
            success: false,
            message: "Please provide a data to create a new user"
        })
    }
    await UserModel.create(data)
    const allUsers = await UserModel.find()
    res.status(201).json({
        success: true,
        message: "Created successfully",
        data: allUsers
    })
}

exports.updateUserData = async(req,res)=>{
    const {id} = req.params
    const {data} = req.body

    const user = await UserModel.findById(id)
    if(!user || Object.keys(user).length === 0){
        return res.status(400).json({
            success: false,
            message: "Provide all the data"
        })
    }
    const updatedData = await UserModel.findOneAndUpdate(
        {_id: id},
        data,
        {new: true}
    )
    if(!updatedData){
        return res.status(404).json({
            success: true,
            message: "User not found"
        })
    }
    res.status(200).json({
        success: true,
        message: "Updated successfully",
        data: updatedData
    })
}

exports.deleteUserById = async(req,res) => {
    const {id} = req.params
    const user = await UserModel.findById(id)

    if(!user){
        return res.status(404).json({
            success: false,
            message: "ID is not there"
        })
    }
    await UserModel.findByIdAndDelete(id)
    res.status(200).json({
        success: true,
        message: "Deleted successfully"
    })
}

exports.getSubscriptionDetailsById = async(req,res) => {
    const {id} = req.params
    const user = await UserModel.findById(id)
    if(!user){
        return res.status(404).json({
            success: false,
            message: "User not found"
        })
    }
    const getDateInDays = (data = '') => {
        let date;
        if(data){
            date = new Date(data)
        }else{
            date = new Date()
        }
        let days = Math.floor(date , (1000*60*60*24))
        return days
    }
    const subscriptiontype = (date) =>{
        if(user.subscriptionType === "Basic"){
            date = date + 30
        }else if(user.subscriptionType === "Standard"){
            date = date + 180
        }else if(user.subscriptionType === "Premium"){
            date = date + 365
        }
        return date;
    }
    const returnDate = getDateInDays(user.returnDate)
    const currentDate = getDateInDays()
    const subscriptionDate = getDateInDays(user.subscriptionDate)
    const subscriptionExpiration = subscriptiontype(subscriptionDate)

    const data = {
        ...user,
        subscriptionExpired: subscriptionExpiration < currentDate,
        subscriptionDaysLeft: subscriptionExpiration - currentDate,
        daysLeftForExpiration: returnDate - currentDate,
        returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
        fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200:100:0

    }

    res.status(200).json({
        success: true,
        data: data
    })
}