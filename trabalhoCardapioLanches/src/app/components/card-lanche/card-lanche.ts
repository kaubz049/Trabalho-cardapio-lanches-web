import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Lanche } from '../../models/lanche';

@Component({
  selector: 'app-card-lanche',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-lanche.html',
  styleUrls: ['./card-lanche.css']
})
export class CardLancheComponent {
  @Input() lanche!: Lanche;
  @Input() isRemover: boolean = false;
  
  @Output() adicionar = new EventEmitter<Lanche>();
  @Output() remover = new EventEmitter<number>();

  onAdicionar() {
    this.adicionar.emit(this.lanche);
  }

  onRemover() {
    this.remover.emit(this.lanche.id);
  }
}
