import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardLancheComponent } from '../../components/card-lanche/card-lanche';
import { Lanche } from '../../models/lanche';
import { PedidoService } from '../../services/pedido.service';

@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule, CardLancheComponent],
  templateUrl: './listagem.html',
  styleUrls: ['./listagem.css']
})
export class ListagemComponent {
  lanches: Lanche[] = [
    { id: 1, nome: 'X-Burger', ingredientes: 'Pão, carne, queijo', preco: 15.00, categoria: 'Clássico' },
    { id: 2, nome: 'X-Salada', ingredientes: 'Pão, carne, queijo, alface, tomate', preco: 18.00, categoria: 'Clássico' },
    { id: 3, nome: 'X-Bacon', ingredientes: 'Pão, carne, queijo, bacon', preco: 22.00, categoria: 'Especial' },
    { id: 4, nome: 'X-Tudo', ingredientes: 'Pão, carne, queijo, bacon, ovo, presunto, alface, tomate', preco: 28.00, categoria: 'Especial' },
    { id: 5, nome: 'Vegetariano', ingredientes: 'Pão integral, hambúrguer de grão de bico, queijo, alface, tomate', preco: 20.00, categoria: 'Saudável' },
    { id: 6, nome: 'Frango Especial', ingredientes: 'Pão, filé de frango, queijo, maionese temperada', preco: 19.00, categoria: 'Frango' }
  ];

  constructor(public pedidoService: PedidoService) {}

  adicionarAoPedido(lanche: Lanche) {
    this.pedidoService.adicionar(lanche);
    alert(`${lanche.nome} adicionado ao pedido!`);
  }
}
