import { Component, OnInit } from '@angular/core';
import { Produto } from './models/produtos';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { ProdutoService } from './services/produtos.service';

@Component({
    selector: 'app-produto',
    templateUrl: './produtos.component.html',
    providers: [MessageService]
})
export class ProdutoComponent implements OnInit {

    produtoDialog: boolean = false;

    deletePetDialog: boolean = false;

    deleteProdutoDialog: boolean = false;

    produtos: Produto[] = [];

    produto: Produto = {};

    selectedProduto: Produto[] = [];

    submitted: boolean = false;

    cols: any[] = [];

    statuses: any[] = [];

    rowsPerPageOptions = [5, 10, 20];

    constructor(private produtoService: ProdutoService, private messageService: MessageService) { }

    ngOnInit() {
        this.produtoService.getProdutos().then(data => {
            console.log("no compoente", data) 
            this.produtos = data
        });
        
        this.cols = [
            { field: 'produto', header: 'Produto' },
            { field: 'price', header: 'Preço' },
            { field: 'description', header: 'Descrição' },
            // { field: 'rating', header: 'Reviews' },
            // { field: 'inventoryStatus', header: 'Status' }
        ];

        // this.statuses = [
        //     { label: 'INSTOCK', value: 'instock' },
        //     { label: 'LOWSTOCK', value: 'lowstock' },
        //     { label: 'OUTOFSTOCK', value: 'outofstock' }
        // ];
    }

    openNew() {
        this.produto = {};
        this.submitted = false;
        this.produtoDialog = true;
    }

    deleteSelectedProduto() {
        this.deleteProdutoDialog = true;
    }

    editPet(produto: Produto) {
        this.produto = { ...produto };
        this.produtoDialog = true;
    }

    deletePet(produto: Produto) {
        this.deletePetDialog = true;
        this.produto = { ...produto };
    }

    confirmDeleteSelected() {
        this.deleteProdutoDialog = false;
        this.produtos = this.produtos.filter(val => !this.selectedProduto.includes(val));
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Produto Deleted', life: 3000 });
        this.selectedProduto = [];
    }

    confirmDelete() {
        this.deletePetDialog = false;
        this.produtos = this.produtos.filter(val => val.id !== this.produto.id);
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Produto Deleted', life: 3000 });
        this.produto = {};
    }

    hideDialog() {
        this.produtoDialog = false;
        this.submitted = false;
    }

    saveProduto() {
    this.submitted = true;

    if (this.produto.name?.trim()) {
        if (this.produto.id) {
            // atualizar produto existente
            // @ts-ignore
            this.produto.inventoryStatus = this.produto.inventoryStatus?.value ?? this.produto.inventoryStatus;

            this.produtoService.updateProduto(this.produto).then((updatedProduto) => {
                // atualiza o array local de produtos
                const index = this.findIndexById(this.produto.id);
                this.produtos[index] = updatedProduto;
                this.produtos = [...this.produtos]; // força atualização da tabela
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Produto Updated', life: 3000 });
                this.produtoDialog = false;
                this.produto = {};
            }).catch(err => {
                console.error(err);
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to update produto', life: 3000 });
            });
        } else {
            // criar novo produto
            // @ts-ignore
            this.produto.inventoryStatus = this.produto.inventoryStatus ? this.produto.inventoryStatus.value : 'INSTOCK';

            this.produtoService.addProduto(this.produto).then((newProduto) => {
                this.produtos.push(newProduto); // adiciona ao array local
                this.produtos = [...this.produtos]; // força atualização da tabela
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Produto Created', life: 3000 });
                this.produtoDialog = false;
                this.produto = {};
            }).catch(err => {
                console.error(err);
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to create produto', life: 3000 });
            });
        }
    }
}

    findIndexById(id: string): number {
        let index = -1;
        for (let i = 0; i < this.produtos.length; i++) {
            if (this.produtos[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    }

    createId(): string {
        let id = '';
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < 5; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return id;
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }
}
