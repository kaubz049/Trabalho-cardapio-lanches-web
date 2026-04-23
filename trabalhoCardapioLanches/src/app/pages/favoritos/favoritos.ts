import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardLancheComponent } from '../../components/card-lanche/card-lanche';
import { PedidoService } from '../../services/pedido.service';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, CardLancheComponent],
  templateUrl: './favoritos.html',
  styleUrls: ['./favoritos.css']
})
export class FavoritosComponent {
  constructor(public pedidoService: PedidoService) {}

  removerDoPedido(id: number) {
    this.pedidoService.remover(id);
  }
}
