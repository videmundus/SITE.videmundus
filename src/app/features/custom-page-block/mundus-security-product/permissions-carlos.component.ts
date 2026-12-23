// import { Component, computed, input } from '@angular/core';
// import { TreeviewContent } from '@core/models/custom-page-blocks.model';

// @Component({
//   selector: 'app-permissions-carlos',
//   templateUrl: './permissions-carlos.component.html',
//   styleUrls: ['./security-blocks.css', './permissions-carlos.component.css'],
// })
// export class PermissionsCarlosComponent {
//   readonly content = input.required<TreeviewContent>();
//   readonly nodes = computed(() => {
//     const nodes = this.content().nodes;
//     const names = new Map(nodes.map(node => [node.code, node.name]));
//     return nodes.map(node => ({
//       ...node,
//       parentName: node.parent ? names.get(node.parent) : undefined,
//     }));
//   });
// }
import { Component, computed, input, signal } from '@angular/core';
import { TreeviewContent } from '@core/models/custom-page-blocks.model';

@Component({
  selector: 'app-permissions-carlos',
  standalone: true,
  templateUrl: './permissions-carlos.component.html',
  styleUrls: ['./permissions-carlos.component.css']
})
export class PermissionsCarlosComponent {
  readonly content = input.required<TreeviewContent>();
  
  // Controla qual ramo está destacado pelo visitante
  readonly activeAppCode = signal<string | null>(null);

  // Nível 0: Empresa
  readonly companyNode = computed(() => 
    this.content().nodes.find(n => n.level === 0)
  );

  // Nível 1: Usuário
  readonly userNode = computed(() => 
    this.content().nodes.find(n => n.level === 1)
  );

  // Nível 2 e 3 agrupados: Cada Aplicação já traz sua Role filha acoplada
  readonly appBranches = computed(() => {
    const nodes = this.content().nodes;
    const apps = nodes.filter(n => n.level === 2);
    
    return apps.map(app => ({
      app,
      role: nodes.find(r => r.level === 3 && r.parent === app.code)
    }));
  });

  setHover(appCode: string | null): void {
    this.activeAppCode.set(appCode);
  }
}
