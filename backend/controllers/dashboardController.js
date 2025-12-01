const Income=require("../models/Income")
const Expense=require("../models/Expense")
const {isValidObjectId,Types}=require("mongoose")

//dashboard data
exports.getDashboardData = async (req, res) => {
    try {
        const userId = req.user.id;
        const userObjectId = new Types.ObjectId(String(userId));

        const totalIncome = await Income.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, total: { $sum: "$amount" } } },
        ]);

        const totalExpense = await Expense.aggregate([
            { $match: { userId: userObjectId } },
            { $group: { _id: null, total: { $sum: "$amount" } } },
        ]);

        // Income last 60 days
        const last60DaysIncomeTransactions = await Income.find({
            userId:userObjectId,
            date: { $gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
        }).sort({ date: -1 });

        const incomelast60Days = last60DaysIncomeTransactions.reduce(
            (sum, t) => sum + t.amount,
            0
        );

        // Expense last 30 days
        const last30DaysExpenseTransactions = await Expense.find({
            userId:userObjectId,
            date: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
        }).sort({ date: -1 });

        const expenselast30Days = last30DaysExpenseTransactions.reduce(
            (sum, t) => sum + t.amount,
            0
        );

        // Recent 5 transactions
        const lastTransactions = [
            ...(await Income.find({ userId:userObjectId }).sort({ date: -1 }).limit(5)).map(
                t => ({ ...t.toObject(), type: "income" })
            ),
            ...(await Expense.find({ userId:userObjectId }).sort({ date: -1 }).limit(5)).map(
                t => ({ ...t.toObject(), type: "expense" })
            ),
        ].sort((a, b) => b.date - a.date);

        res.json({
            totalBalance:
                (totalIncome[0]?.total || 0) - (totalExpense[0]?.total || 0),
            totalIncome: totalIncome[0]?.total || 0,
            totalExpense: totalExpense[0]?.total || 0,

            last30DaysExpenses: {
                total: expenselast30Days,
                transactions: last30DaysExpenseTransactions,
            },

            last60DaysIncome: {
                total: incomelast60Days,
                transactions: last60DaysIncomeTransactions,
            },

            recentTransactions: lastTransactions,
        });
           console.log("All Incomes:", await Income.find({ userId: userObjectId }));
console.log("All Expenses:", await Expense.find({ userId: userObjectId }));

    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};
