
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Transaction } from './models/transaction';
import { TransactionService } from './services/transaction.service';

@Component({
    selector: 'app-root',
    imports: [CommonModule, FormsModule],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App implements OnInit {

    transactions = signal<Transaction[]>([]);
    message = signal('Conectando à API...');

    selectedCategory = signal('');

    editingId: string | null = null;

    categories = computed(() => {
        const categories: string[] = [];

        for (const item of this.transactions()) {
            if (!categories.includes(item.category)) {
                categories.push(item.category);
            }
        }

        return categories;
    });

    filteredTransactions = computed(() =>
        this.transactions().filter(item =>
            this.selectedCategory() === '' ||
            item.category === this.selectedCategory()
        )
    );

    summary = computed(() => {
        let totalIncome = 0;
        let totalExpense = 0;

        for (const item of this.transactions()) {
            if (item.type === 'income') {
                totalIncome += item.amount;
            } else if (item.type === 'expense') {
                totalExpense += item.amount;
            }
        }

        return {
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense
        };
    });

    transaction: Transaction = {
        description: '',
        type: 'income',
        category: '',
        amount: 0,
        date: ''
    };

    constructor(private transactionService: TransactionService) {}

    ngOnInit(): void {
        this.loadTransactions();
    }

    categoryClass(category: string): string {
        const position = this.categories().indexOf(category);
        return 'category-' + (position % 6);
    }

    loadTransactions(): void {
        this.transactionService.getTransactions().subscribe({
            next: (data) => {
                this.transactions.set(data);

                if (!this.categories().includes(this.selectedCategory())) {
                    this.selectedCategory.set('');
                }

                this.message.set('API conectada com sucesso!');
            },
            error: (error) => {
                console.error(error);
                this.message.set('Erro ao conectar com a API.');
            }
        });
    }

    saveTransaction(): void {
        if (this.editingId) {
            this.transactionService.updateTransaction(
                this.editingId,
                this.transaction
            ).subscribe({
                next: () => {
                    this.clearForm();
                    this.loadTransactions();
                },
                error: (error) => {
                    console.error(error);
                    alert('Erro ao atualizar transação.');
                }
            });
        } else {
            this.transactionService.createTransaction(
                this.transaction
            ).subscribe({
                next: () => {
                    this.clearForm();
                    this.loadTransactions();
                },
                error: (error) => {
                    console.error(error);
                    alert('Erro ao cadastrar transação.');
                }
            });
        }
    }

    editTransaction(item: Transaction): void {
        if (!item._id) return;

        this.editingId = item._id;

        this.transaction = {
            description: item.description,
            type: item.type,
            category: item.category,
            amount: item.amount,
            date: item.date.substring(0, 10)
        };
    }

    deleteTransaction(item: Transaction): void {
        if (!item._id) return;

        if (!confirm('Deseja excluir esta transação?')) {
            return;
        }

        this.transactionService.deleteTransaction(item._id).subscribe({
            next: () => {
                if (this.editingId === item._id) {
                    this.clearForm();
                }

                this.loadTransactions();
            },
            error: (error) => {
                console.error(error);
                alert('Erro ao excluir transação.');
            }
        });
    }

    clearForm(): void {
        this.editingId = null;

        this.transaction = {
            description: '',
            type: 'income',
            category: '',
            amount: 0,
            date: ''
        };
    }
}
