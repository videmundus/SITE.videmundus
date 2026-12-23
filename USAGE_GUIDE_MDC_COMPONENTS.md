# 🎯 Guia de Uso - Componentes mundus-data-collector

## 📍 Localização

Todos os componentes estão em:
```
src/app/features/custom-page-block/mundus-data-collector/
```

## 🔗 Como Usar em Outras Páginas

### Passo 1: Importar o Componente

```typescript
import { ArborixPresentationComponent } from '@features/custom-page-block/mundus-data-collector/arborix-presentation.component';

@Component({
  selector: 'app-minha-pagina',
  imports: [ArborixPresentationComponent],
  // ...
})
export class MinhaPageComponent { }
```

### Passo 2: Usar no Template

```html
@if (minhaData(); as content) {
  <app-arborix-presentation [content]="content" />
}
```

### Passo 3: Passar Dados (TypeScript)

```typescript
readonly minhaData = computed(() => {
  const block = this.pageConfig()?.blocks.find(b => b.type === 'lets-talk');
  return block?.type === 'lets-talk' ? block.content : undefined;
});
```

## 📦 Componentes Disponíveis

### 1. IntroMundusDataCollectorComponent
**Selector:** `app-intro-mundus-data-collector`

Renderiza um hero section com:
- Badge com texto em lowercase
- Headline grande e responsivo
- Subheadline
- Suporte (primeiro pilar)

```html
<app-intro-mundus-data-collector [content]="heroContent()" />
```

**Dados Esperados:**
```typescript
{
  badge: string;
  headline: string;
  subheadline: string;
  pillars?: Array<{ answer: string }>;
}
```

---

### 2. DecisionMakingInTheFieldComponent
**Selector:** `app-decision-making-in-the-field`

Renderiza um section editorial com:
- Título
- Lista de parágrafos (alguns destacados)
- Imagem full-width com overlay

```html
<app-decision-making-in-the-field [content]="originStoryContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  items: string[];
  fullWidthImage?: string;
  imageTreatment?: { 
    grayscale?: boolean; 
    darkOverlay?: boolean; 
  };
}
```

---

### 3. FromFieldToDecisionComponent
**Selector:** `app-from-field-to-decision`

Renderiza um fluxo animado com:
- Título, subtitle e description
- Nós com beacons
- Conectores com pulsos luminosos
- Responsivo (vertical em mobile)

```html
<app-from-field-to-decision [content]="animatedFlowContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  subtitle?: string;
  description?: string;
  nodes: string[];
}
```

---

### 4. RealOperationsCapabilitiesComponent
**Selector:** `app-real-operations-capabilities`

Renderiza um grid de cards com:
- Título
- Cards com hover effect
- Título e descrição por card

```html
<app-real-operations-capabilities [content]="featuresGridContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  features: Array<{ 
    title: string; 
    text: string; 
  }>;
}
```

---

### 5. ApplicationForRemoteRealityComponent
**Selector:** `app-application-for-remote-reality`

Renderiza um manifesto com:
- Título
- Lead (subtitle)
- Pontos (alguns destacados)

```html
<app-application-for-remote-reality [content]="remoteRealityContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  subtitle?: string;
  points: string[];
}
```

---

### 6. MundusDataCollectorApplicationsComponent
**Selector:** `app-mundus-data-collector-applications`

Renderiza um grid de aplicações com:
- Título e subtitle
- Cards numerados (01, 02, 03...)
- Gradiente de fundo

```html
<app-mundus-data-collector-applications [content]="applicationsContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  subtitle?: string;
  features: Array<{ 
    title: string; 
    text: string; 
  }>;
}
```

---

### 7. ArborixPresentationComponent
**Selector:** `app-arborix-presentation`

Renderiza um editorial em frame com:
- Título (brand name)
- Tag/subtitle
- Descrição (body text)

```html
<app-arborix-presentation [content]="arborixEasterEggContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  subtitle?: string;
  description?: string;
}
```

---

### 8. FieldExperienceComponent
**Selector:** `app-field-experience`

Renderiza um section textual com:
- Título
- Descrição longa

```html
<app-field-experience [content]="fieldExperienceContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  description?: string;
}
```

---

### 9. MundusDataCollectorContactComponent
**Selector:** `app-mundus-data-collector-contact`

Renderiza um contact box com:
- Título
- Subtitle
- Link de email (clicável)
- Localização (city/state/country)

```html
<app-mundus-data-collector-contact [content]="contactContent()" />
```

**Dados Esperados:**
```typescript
{
  title: string;
  subtitle?: string;
  emailToContact: string;
  cityStateCountry: string;
}
```

---

## 🎨 Personalizações

### Modificar Estilos

Cada componente tem seu próprio CSS. Para customizar:

```css
/* Em seu componente */
::ng-deep app-arborix-presentation .section-easter-egg {
  padding: 20px 0;
  /* suas customizações */
}
```

**Nota:** Use `::ng-deep` apenas se necessário. Prefira criar uma classe wrapper.

### Estender Componentes

Se precisar estender a funcionalidade:

```typescript
// Não faça assim ❌
// Componentes já são muito específicos

// Faça assim ✅
// Crie um novo componente reutilizando o original
@Component({
  selector: 'app-meu-arborix',
  imports: [ArborixPresentationComponent],
  template: `
    <div class="meu-wrapper">
      <app-arborix-presentation [content]="content()" />
      <!-- adicione mais funcionalidade -->
    </div>
  `
})
export class MeuArborixComponent {
  readonly content = input.required<LetsTalkContent>();
}
```

## 📱 Responsividade

Todos os componentes são responsivos! Algumas características:

- **FlowComponent**: Muda de horizontal para vertical em mobile
- **ContactComponent**: Flexbox que adapta a 1 coluna em mobile
- **Grids**: Usam `repeat(auto-fit, minmax(...))` para responsividade automática

## ♿ Acessibilidade

Componentes incluem:
- Semântica HTML correta (`<section>`, `<article>`, `<h2>`, etc)
- `role="img"` em elementos visuais importantes
- `aria-label` em animações
- Contraste de cores WCAG AA
- Tipografia legível

## 🧪 Testar Localmente

### 1. Iniciar servidor de desenvolvimento
```bash
ng serve
```

### 2. Navegar para a página
```
http://localhost:4200/pages/mundus-data-collector
```

### 3. Validar responsividade
- Abra DevTools (F12)
- Use o device toolbar (Ctrl+Shift+M)
- Teste em diferentes breakpoints

### 4. Testar acessibilidade
- Instale extensão AXE DevTools
- Executar scan na página
- Validar relatório

## ⚠️ Cuidados

❌ **NÃO faça:**
- Modificar diretamente o componente apenas para uma página
- Remover `input.required()` para tornar opcional
- Adicionar lógica complexa nos componentes
- Usar `any` ou `unknown` para tipos

✅ **FAÇA:**
- Criar um novo componente se a lógica for diferente
- Usar tipos corretos sempre
- Manter componentes simples e focados
- Usar `computed()` para transformações de dados

## 📚 Referências

- Arquivo HTML: [mundus-data-collector.html](/src/app/features/custom-page/mundus-data-collector.html)
- Arquivo TypeScript: [mundus-data-collector.ts](/src/app/features/custom-page/mundus-data-collector.ts)
- Componentes similares: [mundus-security-product](/src/app/features/custom-page/mundus-security-product.html)

---

**Versão:** 1.0  
**Atualizado:** 2026-11-30  
**Mantido por:** Copilot
