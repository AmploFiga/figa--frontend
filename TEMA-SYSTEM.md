# 🎨 Sistema de Temas Figa - Guia de Implementação

## ✅ Páginas já com Sistema de Temas

1. ✅ **blog.html** (original)
2. ✅ **index.html** (aplicado)
3. ✅ **quem-somos.html** (aplicado)

## 📋 Páginas Pendentes

- ⏳ sistemas.html
- ⏳ como-receber.html
- ⏳ arrecadacao.html
- ⏳ distribuicao.html
- ⏳ simulador.html
- ⏳ clientes.html
- ⏳ cadastro.html
- ⏳ registro-obras.html
- ⏳ mercado-digital.html

---

## 🔧 Como Aplicar o Sistema de Temas

### Passo 1: Adicionar Variáveis CSS de Tema

Substituir o bloco `:root` existente por:

```css
:root {
    /* Paleta Premium Figa (Tema Padrão) */
    --primary: #0A1E35;
    --secondary: #14B8A6;
    --accent: #A3E635;
    --background: #0F1419;
    --surface: #1A2332;
    --text-primary: #F8FAFC;
    --text-secondary: #94A3B8;
    --border: #334155;
    
    /* Cores legadas (compatibilidade) */
    --azul-petroleo: #0E2A47;
    --verde-esmeralda: #1CB5A3;
    --lima-neon: #B7F000;
    --off-white: #F6F7F9;
    --cinza: #707A8A;
    --preto: #0B0D10;
}

/* Light Theme */
[data-theme="light"] {
    --primary: #0F172A;
    --secondary: #0891B2;
    --accent: #84CC16;
    --background: #FFFFFF;
    --surface: #F8FAFC;
    --text-primary: #0F172A;
    --text-secondary: #475569;
    --border: #E2E8F0;
    
    --azul-petroleo: #F8FAFC;
    --verde-esmeralda: #0891B2;
    --lima-neon: #84CC16;
    --off-white: #0F172A;
    --cinza: #475569;
    --preto: #0F172A;
}

/* Dark Theme */
[data-theme="dark"] {
    --primary: #000000;
    --secondary: #06B6D4;
    --accent: #A3E635;
    --background: #000000;
    --surface: #0A0A0A;
    --text-primary: #FAFAFA;
    --text-secondary: #A1A1AA;
    --border: #27272A;
    
    --azul-petroleo: #000000;
    --verde-esmeralda: #06B6D4;
    --lima-neon: #A3E635;
    --off-white: #FAFAFA;
    --cinza: #A1A1AA;
    --preto: #000000;
}
```

### Passo 2: Adicionar Transição no Body

No CSS do `body`, adicionar:

```css
body {
    /* ... propriedades existentes ... */
    transition: background-color 0.3s ease, color 0.3s ease;
}
```

### Passo 3: Adicionar CSS do Theme Switcher

Adicionar após `.mobile-menu-toggle`:

```css
.theme-switcher {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    background: rgba(26, 35, 50, 0.5);
    padding: 0.25rem;
    border-radius: 12px;
    border: 1px solid var(--border);
}

[data-theme="light"] .theme-switcher {
    background: rgba(248, 250, 252, 0.8);
}

[data-theme="dark"] .theme-switcher {
    background: rgba(10, 10, 10, 0.8);
}

.theme-btn {
    padding: 0.5rem 0.75rem;
    border: none;
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-size: 0.85rem;
    font-weight: 600;
}

.theme-btn:hover {
    color: var(--text-primary);
}

.theme-btn.active {
    background: var(--accent);
    color: var(--primary);
}
```

### Passo 4: Adicionar Atributo no Body

Alterar a tag `<body>` para:

```html
<body data-theme="figa">
```

### Passo 5: Adicionar Botões Theme Switcher no HTML

Adicionar ANTES do link "Contato" no menu de navegação:

```html
<li>
    <div class="theme-switcher">
        <button class="theme-btn" data-theme="light" title="Tema Claro">
            <i class="fas fa-sun"></i>
        </button>
        <button class="theme-btn active" data-theme="figa" title="Tema Figa">
            <i class="fas fa-palette"></i>
        </button>
        <button class="theme-btn" data-theme="dark" title="Tema Escuro">
            <i class="fas fa-moon"></i>
        </button>
    </div>
</li>
```

### Passo 6: Adicionar JavaScript de Controle de Temas

Adicionar NO FINAL do `<script>` existente, ANTES de `</script>`:

```javascript
// Theme Switcher
const themeButtons = document.querySelectorAll('.theme-btn');
const body = document.body;

const savedTheme = localStorage.getItem('figa-theme') || 'figa';
body.setAttribute('data-theme', savedTheme);
updateActiveThemeButton(savedTheme);

themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        body.setAttribute('data-theme', theme);
        localStorage.setItem('figa-theme', theme);
        updateActiveThemeButton(theme);
    });
});

function updateActiveThemeButton(theme) {
    themeButtons.forEach(btn => {
        if (btn.getAttribute('data-theme') === theme) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}
```

---

## 🎨 Temas Disponíveis

### 1. **Tema Figa** (Padrão)
- Cores da marca
- Azul Marinho Premium (#0A1E35)
- Teal Moderno (#14B8A6)
- Lima Vibrante (#A3E635)

### 2. **Tema Light** (Claro)
- Fundo branco
- Textos escuros
- Ideal para leitura diurna

### 3. **Tema Dark** (Escuro)
- Fundo preto
- Alto contraste
- Reduz fadiga visual

---

## 🔍 Teste de Implementação

Após aplicar as mudanças:

1. ✅ Verificar se os 3 botões aparecem no menu
2. ✅ Clicar em cada tema e verificar mudança visual
3. ✅ Recarregar a página e verificar se o tema persiste
4. ✅ Verificar em modo mobile (menu hamburger)
5. ✅ Validar que todas as cores mudam corretamente

---

## 💡 Dicas

- As variáveis legadas (`--azul-petroleo`, etc.) garantem compatibilidade
- O tema é salvo em `localStorage` como `'figa-theme'`
- O tema padrão é `'figa'`
- As transições são suaves (0.3s)
- Os temas são sincronizados entre páginas

---

**Última atualização:** Maio 2026  
**Status:** Sistema implementado em 3 de 12 páginas
