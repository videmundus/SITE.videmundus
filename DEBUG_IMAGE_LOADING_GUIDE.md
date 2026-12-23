# 🔍 Guia de Debugging - Imagem não carregando

## 🎯 Objetivo
Identificar por que a imagem em `decision-making-in-the-field` não está carregando

## 🚀 Passos para Debugar

### PASSO 1: Abrir DevTools
```
1. Ir ao navegador (Chrome, Firefox, etc)
2. Pressionar F12 (ou Cmd+Option+I no Mac)
3. Vai abrir Developer Tools
```

### PASSO 2: Ir para Console
```
1. No DevTools, procurar pela aba "Console"
2. Limpar console (ícone de lixeira)
3. Recarregar a página (F5 ou Ctrl+R)
```

### PASSO 3: Procurar por mensagens de debugging
Na página mundus-data-collector, procure pelas mensagens:

**Se tudo estiver OK:**
```
🖼️ DecisionMaking Component:
  - Title: "Tomada de Decisão em Campo" (ou algo similar)
  - fullWidthImage: "/images/decision-making-field.jpg" (ou similar)
  - imageTreatment: {grayscale: true, darkOverlay: true}
  - Tentando carregar imagem: /images/...
```

**Se houver erro:**
```
❌ Erro ao carregar imagem: /images/decision-making-field.jpg
```

**Se fullWidthImage for vazio:**
```
⚠️ ALERTA: fullWidthImage é undefined ou vazio!
```

---

## 🔎 Possíveis Causas e Soluções

### 1️⃣ **fullWidthImage é undefined/vazio**

**Sintoma:** Vê o alerta "⚠️ ALERTA: fullWidthImage é undefined ou vazio!"

**Causa:** Dados não estão chegando do banco de dados

**Solução:**
```
1. Verificar banco de dados
2. Ir para page que contém o bloco "decision-making-in-the-field"
3. Confirmar que fullWidthImage tem um valor
4. Verificar se o campo está preenchido corretamente
```

---

### 2️⃣ **Caminho da imagem está errado**

**Sintoma:** Console mostra "Tentando carregar imagem: /images/algo.jpg" MAS a imagem não apareça + erro de network

**Verificação no DevTools:**
```
1. Abrir aba "Network" (ao lado de Console)
2. Recarregar página
3. Procurar por requisições de imagem
4. Se der 404 (Not Found), o arquivo não existe
```

**Exemplo de erro:**
```
GET /images/decision-making-field.jpg 404 (Not Found)
```

**Solução:**
```
1. Verificar se arquivo existe em: /public/images/
2. Se não existir, fazer upload
3. Se existir mas com nome diferente, atualizar no banco
4. Verificar capitulação (maiúsculas/minúsculas)
```

---

### 3️⃣ **CORS ou permissão**

**Sintoma:** Console mostra erro CORS

**Solução:**
```
1. Se imagem está em domínio externo, pode haver bloqueio CORS
2. Adicionar headers corretos no servidor
3. Ou mover imagem para /public/images/
```

---

### 4️⃣ **Imagem muito grande (3MB+)**

**Sintoma:** Tudo está correto, mas imagem leva muito tempo para carregar

**Soluções:**
```
1. Converter para WebP (reduz 60-80%)
2. Comprimir com TinyPNG, ImageMagick, etc
3. Usar srcset para imagens responsivas
4. Adicionar preview/placeholder
```

---

## 🧪 Teste Passo a Passo

### Teste 1: Verificar se a imagem está sendo bindada
```
1. Abrir console (F12)
2. Recarregar página
3. Procurar por: "🖼️ DecisionMaking Component:"
4. Ver qual é o valor de fullWidthImage
```

### Teste 2: Verificar se arquivo existe
```
1. Copiar o valor de fullWidthImage do console
2. Exemplo: "/images/decision-making-field.jpg"
3. Abrir em nova aba do navegador: http://localhost:4200/images/decision-making-field.jpg
4. Se aparecer: arquivo existe ✓
5. Se der 404: arquivo não existe ✗
```

### Teste 3: Verificar Network
```
1. Abrir DevTools > Network tab
2. Recarregar página
3. Procurar por requisição de imagem
4. Clique nela para ver status
5. Se for 404: arquivo não existe
6. Se for 200: arquivo está OK mas pode haver outro problema
```

### Teste 4: Verificar CSS
```
1. DevTools > Elements/Inspector
2. Procurar pela tag <img> do decision-making
3. Verificar se tem class "bw-high-contrast"
4. Verificar se o filtro CSS está aplicando corretamente
5. Se tiver erro, o filtro pode estar quebrado
```

---

## 📋 Checklist de Verificação

### ✅ Dados (banco de dados)
- [ ] `fullWidthImage` tem um valor? (não vazio)
- [ ] Campo está preenchido corretamente?
- [ ] Arquivo de imagem existe em `/public/images/`?
- [ ] Caminho está escrito corretamente (capitulação)?

### ✅ Componente (código)
- [ ] HTML tem `@if (content().fullWidthImage)` ?
- [ ] `[src]="content().fullWidthImage"` está correto?
- [ ] TypeScript importa `effect`?
- [ ] Handler de erro está registrado?

### ✅ Browser (navegador)
- [ ] Recarregou página? (F5)
- [ ] Console mostra mensagens de debug?
- [ ] Network tab mostra requisição de imagem?
- [ ] Imagem tem status 200 ou 404?

### ✅ CSS (estilos)
- [ ] `.full-width-media` tem altura definida?
- [ ] `contain: layout` está presente?
- [ ] Filtro está aplicando (grayscale, contrast)?
- [ ] Overlay está visível?

---

## 🛠️ Comandos Úteis no Console

### Ver valor atual de fullWidthImage
```javascript
// Copie e cole no Console:
// (Pode não funcionar devido a encapsulamento do Angular, mas tente)
document.querySelector('img[alt*="Imagem"]')?.src
```

### Ver todas as imagens carregadas
```javascript
Array.from(document.querySelectorAll('img')).map(img => ({
  src: img.src,
  alt: img.alt,
  status: img.complete ? 'Carregada' : 'Carregando'
}))
```

### Checar se há erros de imagem
```javascript
Array.from(document.querySelectorAll('img')).filter(img => img.naturalHeight === 0)
```

---

## 🎯 Próximas Ações

**Se fullWidthImage é undefined:**
1. ✅ Verificar banco de dados
2. ✅ Confirmar que a página tem esse bloco com imagem
3. ✅ Atualizar o banco se necessário

**Se caminho está errado:**
1. ✅ Encontrar arquivo correto em `/public/images/`
2. ✅ Atualizar caminho no banco
3. ✅ Recarregar página

**Se arquivo não existe:**
1. ✅ Fazer upload para `/public/images/`
2. ✅ Atualizar caminho no banco
3. ✅ Recarregar página

**Se arquivo é muito grande:**
1. ✅ Comprimir imagem
2. ✅ Converter para WebP
3. ✅ Fazer upload
4. ✅ Atualizar caminho no banco

---

## 📞 Info de Suporte

Quando reportar problema, inclua:
1. Screenshot do Console (com mensagens de debug)
2. URL da imagem que deveria aparecer
3. Status da imagem (404? 200? Vazio?)
4. Tamanho da imagem em MB
5. Nome do arquivo exato

---

**Status:** ✅ Debugging ativado  
**Próximo passo:** Executar os testes acima e relatar resultados

