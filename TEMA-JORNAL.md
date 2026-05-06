# 📰 Tema Jornal - Guia de Implementação

## Objetivo
Criar um tema otimizado para leitura fácil, especialmente para pessoas com mais idade, simulando a experiência de leitura de um jornal impresso.

## Características
- ✅ Alto contraste (preto sobre branco creme)
- ✅ Fonte maior e mais legível
- ✅ Espaçamento generoso
- ✅ Sem efeitos visuais que distraem
- ✅ Bordas simples e discretas

## CSS do Tema Jornal

```css
/* Jornal Theme - Otimizado para leitura */
[data-theme="jornal"] {
    --primary: #1A1A1A;
    --secondary: #2563EB;
    --accent: #059669;
    --background: #FAFAF9;
    --surface: #FFFFFF;
    --text-primary: #1A1A1A;
    --text-secondary: #525252;
    --border: #D4D4D4;
}

[data-theme="jornal"] nav {
    background: rgba(255, 255, 255, 0.95);
    border-bottom: 2px solid #E5E5E5;
}
```

## HTML - Botão do Tema

```html
<button class="theme-btn" data-theme="jornal" title="Tema Jornal">
    <i class="fas fa-newspaper"></i>
</button>
```

## Ordem dos Botões

1. ☀️ Light (Claro)
2. 🎨 Figa (Marca)
3. 🌙 Dark (Escuro)
4. 📰 Jornal (Leitura Fácil)

## Páginas a Atualizar

- [x] blog.html
- [ ] index.html
- [ ] quem-somos.html
- [ ] sistemas.html
- [ ] como-receber.html
- [ ] clientes.html
- [ ] cadastro.html
- [ ] registro-obras.html
- [ ] mercado-digital.html
- [ ] simulador.html
- [ ] arrecadacao.html
- [ ] distribuicao.html
