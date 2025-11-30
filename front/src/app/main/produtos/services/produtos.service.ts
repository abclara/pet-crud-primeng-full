import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Produto } from '../models/produtos';
import {environment} from '../../../../environments/environment'

@Injectable()
export class ProdutoService {
    constructor(private http: HttpClient) { }

    headers = new HttpHeaders({
        "Authorization": `Bearer ${localStorage.getItem("token")}`
    });

    urlApi = environment.baseUrl+"/produtos"

    getProdutosSmall() {
        return this.http.get<any>('assets/demo/data/products-small.json')
            .toPromise()
            .then(res => res.data as Produto[])
            .then(data => data);
    }

    getProdutos() {
        return this.http.get<any>(this.urlApi, {headers: this.headers})
            .toPromise()
            .then(res => {
                console.log("Pers service", res)
                return res.produtos as Produto[]
            })
    }

    getProdutos2() {
        return this.http.get<any>('assets/demo/data/produto.json')
            .toPromise()
            .then(res => res.data as Produto[])
            .then(data => data);
    }

    getProdutosMixed() {
        return this.http.get<any>('assets/demo/data/products-mixed.json')
            .toPromise()
            .then(res => res.data as Produto[])
            .then(data => data);
    }

    getProdutosWithOrdersSmall() {
        return this.http.get<any>('assets/demo/data/products-orders-small.json')
            .toPromise()
            .then(res => res.data as Produto[])
            .then(data => data);
    }

        // Criar produto
    addProduto(produto: Produto) {
        return this.http.post<Produto>(this.urlApi, produto, { headers: this.headers })
            .toPromise();
    }

    // Atualizar produto
    updateProduto(produto: Produto) {
        return this.http.put<Produto>(`${this.urlApi}/${produto.id}`, produto, { headers: this.headers })
        .toPromise();
    }
}