import { Component, OnInit } from '@angular/core';
import { CosmeticoService, Cosmetico } from './services/cosmetico.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  cosmeticos: Cosmetico[] = [];
  form: Cosmetico = { codigo: 0, nome: '', marca: '', preco: 0, quantidade: 0, descricao: '' };
  editando: boolean = false;

  constructor(private cosmeticoService: CosmeticoService) { }

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.cosmeticoService.listar().subscribe(data => this.cosmeticos = data);
  }

  salvar() {
    if (this.editando && this.form._id) {
      this.cosmeticoService.atualizar(this.form._id, this.form).subscribe(() => {
        this.carregar();
        this.cancelar();
      });
    } else {
      this.cosmeticoService.criar(this.form).subscribe(() => {
        this.carregar();
        this.resetar();
      });
    }
  }

  editar(c: Cosmetico) {
    this.form = { ...c };
    this.editando = true;
  }

  deletar(id?: string) {
    if (!id) return;
    this.cosmeticoService.deletar(id).subscribe(() => this.carregar());
  }

  cancelar() {
    this.resetar();
    this.editando = false;
  }

  resetar() {
    this.form = { codigo: 0, nome: '', marca: '', preco: 0, quantidade: 0, descricao: '' };
  }
}
