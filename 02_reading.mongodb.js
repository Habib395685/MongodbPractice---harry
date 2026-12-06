use ('ecommerce')

// db.products.find({price:{$gt : 500, $lt : 1000}});
// db.products.find({$or : [{category : 'Electronics'},{price : {$gte : 500, $lte : 1000}}]})

// db.products.find({},{name : 1, price : 1, _id : 0})

db.products.find().sort({price : -1}).limit(2)