import { Component } from '@angular/core';

@Component({
  selector: 'app-listar-pensamento',
  templateUrl: './listar-pensamento.component.html',
  styleUrls: ['./listar-pensamento.component.css'],
})
export class ListarPensamentoComponent {
  listarPensamento = [
    {
      conteudo: 'Comunicação entre componentes1',
      autoria: 'Bianca',
      modelo: 'modelo1',
    },

    {
      conteudo: 'Comunicação entre componentes',
      autoria: 'Vanessa',
      modelo: 'modelo2',
    },
    {
      conteudo: 'Comunicação entre componentes',
      autoria: 'Camila',
      modelo: 'modelo3',
    },
  ];
  constructor() { }

  ngOnInit(): void { }

}
