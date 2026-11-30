
export interface Transaction {
    _id?: string;
    description: string;
    type: 'income' | 'expense';
    category: string;
    amount: number;
    date: string;
    createdAt?: string;
    updatedAt?: string;
}
