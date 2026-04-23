import { Injectable } from '@angular/core';
import { Lanche } from '../models/lanche';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  private itensSelecionados: Lanche[] = [];

  getItens() {
    return this.itensSelecionados;
  }

  adicionar(lanche: Lanche) {
    this.itensSelecionados.push(lanche);
  }

  remover(id: number) {
    const index = this.itensSelecionados.findIndex(item => item.id === id);
    if (index !== -1) {
      this.itensSelecionados.splice(index, 1);
    }
  }

  getTotal() {
    return this.itensSelecionados.length;
  }
}
