# Library-Management-System

This is a library management API backened for the management of books and users

# Routes and the endpoints

## /users
GET: Get all the list of the users in the system
POST: Create/Register a new user

## /users/{id}
GET: Get a user by their id
PUT: Update a user by their id
DELETE: Deleting a user by their id (Check if the user still has an issued book) && (is there any penalty to be collected)

## /users/subscription-details/{id}
GET: Get a user subscription details by their id 

  >>Date of subscription
  >>Valid till date?
  >>If they have any penalty

## /books

GET: Get all the books in the system
POST: Add a new book to the system

## /books/{id}
GET: Get a book by their id
PUT: Update the book by their id
DELETE: Delete a book by their id

## /books/issued
GET: Get all the issued books

## /books/issued/withFine
GET: Get all issued books with their fine amount

## Subscription Types
Basic(3 months)
Standard(6 months)
Premium(12 months)

>> If the user missed the renewel date , then user should be collected with $100
>> If the user missed the subscription , then user should be collected with $100
>> If the user misses both renewel and subscription , then user should be collected with $200

## Commands
npm init
npm i express
npm i nodemon --save-dev
npm run dev

To restore node_modules and package-lock.json => npm i/npm install

npm i mongoose

npm i mongodb

npm i dotenv