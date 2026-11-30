
const Transaction = require('../models/Transaction');

// Selecionar apenas os campos permitidos
function getTransactionData(body) {
    const { description, type, category, amount, date } = body;

    return {
        description,
        type,
        category,
        amount,
        date
    };
}

// CREATE - Cadastrar transação
async function createTransaction(req, res) {
    try {
        const transaction = await Transaction.create(
            getTransactionData(req.body)
        );

        res.status(201).json(transaction);
    } catch (error) {
        handleError(res, error);
    }
}

// READ - Listar transações
async function getTransactions(req, res) {
    try {
        const transactions = await Transaction.find()
            .sort({ date: -1 });

        res.status(200).json(transactions);
    } catch (error) {
        handleError(res, error);
    }
}

// UPDATE - Atualizar transação
async function updateTransaction(req, res) {
    try {
        const transaction = await Transaction.findByIdAndUpdate(
            req.params.id,
            getTransactionData(req.body),
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!transaction) {
            return res.status(404).json({
                message: 'Transação não encontrada.'
            });
        }

        res.status(200).json(transaction);
    } catch (error) {
        handleError(res, error);
    }
}

// DELETE - Excluir transação
async function deleteTransaction(req, res) {
    try {
        const transaction = await Transaction.findByIdAndDelete(
            req.params.id
        );

        if (!transaction) {
            return res.status(404).json({
                message: 'Transação não encontrada.'
            });
        }

        res.status(200).json({
            message: 'Transação excluída com sucesso.'
        });
    } catch (error) {
        handleError(res, error);
    }
}

// Tratamento de erros
function handleError(res, error) {
    if (
        error.name === 'ValidationError' ||
        error.name === 'CastError'
    ) {
        return res.status(400).json({
            message: error.message
        });
    }

    console.error(error);

    res.status(500).json({
        message: 'Erro interno do servidor.'
    });
}

module.exports = {
    createTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction
};
