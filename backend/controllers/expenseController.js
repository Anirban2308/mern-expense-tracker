const xlsx=require("xlsx")
const Expense=require("../models/Expense")
const { Types } = require("mongoose");

//add expense source
exports.addExpense=async(req,res,next)=>{
    const userId=req.user.id
    
    try {
        const{icon,category,amount,date}=req.body
        if(!category || !amount || !date){
            return res.status(400).json({message:"All fields are required"})
        }
        const newExpense=new Expense({
                userId: new Types.ObjectId(userId),
                icon,
                category,
                amount,
                date: new Date(date)
        })
        await newExpense.save()
        res.status(200).json(newExpense)
    } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server Error", error: error.message });
}

}
//add expense source
exports.getAllExpense=async(req,res,next)=>{
    const userId=req.user.id

    try {
        const expense = await Expense.find({ userId: new Types.ObjectId(userId) }).sort({ date: -1 });

        res.json(expense)
    } catch (error) {
         res.status(500).json({message:"server Error"})
    }
}
//add expense source
exports.deleteExpense=async(req,res,next)=>{
    try{
        await Expense.findByIdAndDelete(req.params.id)
        res.json({message:"Expense deleted successfully"})
    } catch (error) {
         res.status(500).json({message:"server Error"})
    }
}
//add expense source
exports.downloadExpenseExcel=async(req,res,next)=>{
    const userId=req.user.id

    try {
        const expense = await Expense.find({ userId }).sort({ date: -1 });

        const data=expense.map((item)=>({
            Category:item.category,
            Amount:item.amount,
            Date:item.date,
        }))
        const wb=xlsx.utils.book_new()
        const ws=xlsx.utils.json_to_sheet(data)
        xlsx.utils.book_append_sheet(wb,ws,"expense")
        xlsx.writeFile(wb,"expense_details.xlsx")
        res.download("expense_details.xlsx")
    } catch (error) {
         res.status(500).json({message:"server Error"})
    }
}