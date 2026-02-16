const Transaction = require('../models/Transactions'); 

const addTransaction = async (req, res) => {

    const transaction =  new Transaction({
        ...req.body,
        user: req.user
    });
    await transaction.save();
    res.status(201).json({ msg: "Transaction added successfully" });
}


const getTransactions = async (req,res)=>{
    const {page=1,limit=10,search,category,min,max} = req.query;

    let query = { user:req.user };

    if(category) query.category = category;

    if(search){
        query.title = { $regex: search, $options:"i" };
    }

    if(min || max){
        query.amount = {};
        if(min) query.amount.$gte = Number(min);
        if(max) query.amount.$lte = Number(max);
    }

    const transactions = await Transaction.find(query)
    .sort({date:-1})
    .skip((page-1)*limit)
    .limit(Number(limit));

    const total = await Transaction.countDocuments(query);

    res.json({
        transactions,
        total,
        page,
        pages: Math.ceil(total/limit)
    });
};

const updateTransaction = async (req,res)=>{
    const updated = await Transaction.findOneAndUpdate(
        { _id: req.params.id, user: req.user },
        req.body,
        { new: true }
    );
    if(!updated) return res.status(404).json({ msg: "Transaction not found" });
    res.json({ msg: "Transaction updated successfully", transaction: updated });
};

const deleteTransaction = async (req,res)=>{
    const deleted = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user });
    if(!deleted) return res.status(404).json({ msg: "Transaction not found" });
    res.json({ msg: "Transaction deleted successfully" });
};

module.exports = { addTransaction, getTransactions, updateTransaction, deleteTransaction };

