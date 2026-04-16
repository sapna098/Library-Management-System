const express = require("express")
const {users} = require("../data/users.json")
const {UserModel , BookModel} = require("../models/index")
const { getAllUsers, getUserById, createNewUser, updateUserData, deleteUserById, getSubscriptionDetailsById } = require("../controllers/user-controller")

const router = express.Router()

//GET: Get all the list of the users in the system
// router.get("/",(req,res)=>{
//     res.status(200).json({
//         success: true,
//         data: users
//     })
// })
router.get("/",getAllUsers)

//GET: Get a user by their id
// router.get("/:id",(req,res)=>{
//     const {id} = req.params;
//     const user = users.find((each)=>each.id === id)
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User not found for id: ${id}`
//         })
//     }
//     res.status(200).json({
//         success: true,
//         data: user
//     })
// })
router.get("/:id",getUserById)

//POST: Create/Register a new user
// router.post("/",(req,res)=>{
//     const {id,name,surname,email,subscriptionType,subscriptionDate} = req.body
//     if(!id || !name || !surname || !email || !subscriptionType || !subscriptionDate){
//         return res.status(400).json({
//             success: false,
//             message: "Please fill all the requires fields"
//         })
//     }
//     const user = users.find((each)=>each.id === id)
//     if(user){
//         return res.status(409).json({
//             success: false,
//             message: "This id is already exist"
//         })
//     }

//     users.push({id,name,surname,email,subscriptionType,subscriptionDate})

//     res.status(201).json({
//         success: true,
//         message: "User created successfully",
//         data: {id,name,surname,email,subscriptionType,subscriptionDate}
//     })
// })
router.post("/",createNewUser)

//PUT: Update a user by their id
// router.put("/:id",(req,res)=>{
//     const {id} = req.params
//     const {data} = req.body

//     const user = users.find((each)=> each.id === id)
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User not found for id: ${id}`
//         })
//     }

//     const updatedData = users.map((each)=>{
//         if(each.id === id){
//             return{
//             ...each,
//             ...data
//         }
//         }
//         return each
        
//     })

//     res.status(200).json({
//         success: true,
//         data: updatedData,
//         message: "User Updated successfully"
//     })
// })
router.put("/:id",updateUserData)

//DELETE: Deleting a user by their id (Check if the user still has an issued book) && (is there any penalty to be collected)
// router.delete("/:id",(req,res)=>{
//     const {id} = req.params

//     const user = users.find((each)=>each.id === id)
//     if(!user){
//         res.status(404).json({
//             success: false,
//             message: `User not found for id: ${id}`
//         })
//     }

//     const deletedData = users.filter((each)=>each.id !== id)
//     //Another approach
//     // const index = users.indexOf(user)
//     // users.splice(index,1)

//     res.status(200).json({
//         success: true,
//         data: deletedData,
//         message: `User id ${id} deleted successfully`
//     })
// })
router.delete("/:id",deleteUserById)

//## Subscription Types
// Basic(3 months)
// Standard(6 months)
// Premium(12 months)
// router.get("/subscription-details/:id",(req,res)=>{
//     const {id} = req.params
//     const user = users.find((each)=>each.id===id)
//     if(!user){
//         return res.status(404).json({
//             success: false,
//             message: `User not found for id: ${id}`
//         })
//     }
//     const getDateInDays = (data = '') => {
//         let date;
//         if(data){
//             date = new Date(data)
//         }else{
//             date = new Date()
//         }
//         let days = Math.floor(date , (1000*60*60*24))
//         return days
//     }
//     const subscriptiontype = (date) =>{
//         if(user.subscriptionType === "Basic"){
//             date = date + 30
//         }else if(user.subscriptionType === "Standard"){
//             date = date + 180
//         }else if(user.subscriptionType === "Premium"){
//             date = date + 365
//         }
//         return date;
//     }
//     const returnDate = getDateInDays(user.returnDate)
//     const currentDate = getDateInDays()
//     const subscriptionDate = getDateInDays(user.subscriptionDate)
//     const subscriptionExpiration = subscriptiontype(subscriptionDate)


//     const data = {
//         ...user,
//         subscriptionExpired: subscriptionExpiration < currentDate,
//         subscriptionDaysLeft: subscriptionExpiration - currentDate,
//         daysLeftForExpiration: returnDate - currentDate,
//         returnDate: returnDate < currentDate ? "Book is overdue" : returnDate,
//         fine: returnDate < currentDate ? subscriptionExpiration <= currentDate ? 200:100:0

//     }


//     res.status(200).json({
//         success: true,
//         data: data
//     })
// })

router.get("/subscription-details/:id",getSubscriptionDetailsById)

module.exports = router