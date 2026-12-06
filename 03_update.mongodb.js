use ('ecommerce')

// db.products.updateOne(
//     {name : "Gaming Laptop"},
//     {$set :{price : 5000}}
// )

// db.products.updateMany(
//     {category : "Electronics"},
//     {$inc : {stock : 10}}
// )

db.products.updateOne(
    {name : "Wireless Mouse"},
    {$push : {tags : "Mouse"}}
)