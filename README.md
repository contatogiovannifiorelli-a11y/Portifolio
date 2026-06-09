# 📊 Portfólio Power BI

Portfolio pessoal para analistas de dados e desenvolvedores Power BI, hospedado via **GitHub Pages**.

## 🚀 Como publicar no GitHub Pages

### 1. Crie um repositório no GitHub
- Acesse [github.com](https://github.com) e crie um novo repositório
- Nome sugerido: `portfolio-powerbi` ou `seu-usuario.github.io`

### 2. Faça o upload dos arquivos
```bash
git init
git add .
git commit -m "feat: portfólio Power BI inicial"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPO.git
git push -u origin main
```

### 3. Ative o GitHub Pages
- Vá em **Settings → Pages**
- Em **Source**, selecione `Deploy from a branch`
- Escolha a branch `main` e a pasta `/ (root)`
- Clique em **Save**

Seu portfólio estará disponível em:
`https://SEU_USUARIO.github.io/NOME_DO_REPO/`

---

## ✏️ Como personalizar

### Informações pessoais (`index.html`)
Busque e substitua os seguintes campos:

| Campo | Onde encontrar | Exemplo |
|---|---|---|
| `[Seu Nome]` | Meta description | `João Silva` |
| `DataVizPro` | Logo e footer | `João Analytics` |
| `seu@email.com` | Seção contato | `joao@email.com` |
| `linkedin.com/in/seu-perfil` | Links | `linkedin.com/in/joaosilva` |
| `github.com/seu-usuario` | Links | `github.com/joaosilva` |

### Projetos
Cada projeto é um `<article class="card">` na seção `#projetos`. Para adicionar/editar:
1. Copie um bloco `<article class="card">` existente
2. Altere o `data-category` (opções: `vendas`, `financeiro`, `rh`, `logistica`)
3. Edite título, descrição, tags e o link do relatório Power BI
4. Adicione a imagem do dashboard em `assets/img/` e referencie em `card__img--N`

### Estatísticas (hero)
No HTML, localize os elementos com `data-target`:
```html
<span class="stat__n" data-target="24">0</span>
```
Altere o número no `data-target`.

### Formulário de contato
O formulário usa [Formspree](https://formspree.io) (gratuito). Para ativar:
1. Crie uma conta em formspree.io
2. Crie um novo formulário e copie o ID
3. Em `assets/js/main.js`, substitua a URL no comentário e descomente as linhas do Formspree

### Foto de perfil
Substitua o ícone SVG placeholder pelo seu `<img>` dentro de `.sobre__avatar`:
```html
<img src="assets/img/foto.jpg" alt="Seu Nome" />
```

---

## 🗂️ Estrutura de arquivos

```
portfolio/
├── index.html              ← Página principal
├── README.md               ← Este arquivo
├── assets/
│   ├── css/
│   │   └── style.css       ← Todos os estilos
│   ├── js/
│   │   └── main.js         ← Interações e animações
│   └── img/                ← Suas imagens e capturas de tela
└── .nojekyll               ← Desabilita processamento Jekyll
```

---

## 🎨 Personalização avançada

### Cores (CSS Variables em `style.css`)
```css
:root {
  --bg:      #0A0E1A;   /* fundo principal */
  --amber:   #F7C948;   /* cor de destaque */
  --text:    #E8EDF5;   /* texto principal */
}
```

### Adicionar novas categorias de filtro
1. No HTML, adicione um botão `<button class="filter-btn" data-filter="nova">Nova</button>`
2. Nos cards, use `data-category="nova"`

---

## 📄 Licença

Livre para uso pessoal. Mantenha os créditos se redistribuir.
