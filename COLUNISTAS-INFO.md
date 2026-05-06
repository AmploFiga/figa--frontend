# 👥 Sistema de Colunistas - Blog Figa

**Data:** 05/05/2026  
**Versão:** 1.0

---

## 📋 Visão Geral

O Blog Figa possui um **sistema de colunistas flexível** que permite ter:
- ✅ **Colunistas fixos** (múltiplos)
- ✅ **Colunista automático** (Figa IA)
- ✅ **Convidados esporádicos** (artigos pontuais)

---

## 👥 Colunistas Atuais

### Status: **Maio 2026**

| Nome | Tipo | Status | Descrição |
|------|------|--------|-----------|
| **Pedro Figueira** | Humano (fixo) | ✅ Ativo | Fundador da Figa, Dados e IA |
| **Figa IA** | Automático | ✅ Ativo | Análise de dados públicos |
| **Outros colunistas** | Humano (fixo) | ⏳ Aguardando | Vagas abertas para especialistas |
| **Convidados** | Humano (pontual) | ✅ Aberto | Artigos esporádicos via convite |

---

## 🎯 Tipos de Colaboração

### 1. Colunista Fixo 🌟

**Características:**
- Publica regularmente (semanal, quinzenal ou mensal)
- Tem perfil permanente na sidebar do blog
- Avatar, bio e links sociais exibidos
- Artigos assinados com nome do colunista

**Status Atual:**
- ✅ Pedro Figueira (ativo)
- ⏳ Vagas abertas para outros especialistas

**Como se tornar:**
1. Ter expertise comprovada em:
   - Direitos autorais
   - Legislação musical
   - Mercado musical
   - Tecnologia musical
   - IA e música
2. Propor calendário editorial
3. Enviar amostras de conteúdo
4. Contato: pedro@amplo.app.br

---

### 2. Figa IA (Automático) 🤖

**Características:**
- Análise automática de dados públicos
- Posts baseados em fontes oficiais (Lei 9.610/98, ECAD, etc.)
- Sempre inclui disclaimer "Fonte: ..."
- Conteúdo objetivo e informativo

**Status:**
- ✅ Permanentemente ativo

---

### 3. Convidados 📝

**Características:**
- Artigos pontuais/esporádicos
- Não têm perfil fixo na sidebar
- Assinatura no artigo individual
- Temas específicos ou especializados

**Status:**
- ✅ Sempre aberto para submissões

**Como participar:**
1. Clique em "Enviar Artigo" no blog
2. Preencha formulário (contato.html?assunto=colunista)
3. Descreva tema e expertise
4. Aguarde avaliação da equipe Figa

---

## 🔧 Como Adicionar Novo Colunista Fixo

### Passo 1: Criar Card no HTML

Adicione um novo bloco após o último colunista (linha ~1128 de blog.html):

```html
<!-- Novo Colunista -->
<div class="colunista-card">
    <img src="https://ui-avatars.com/api/?name=Nome+Sobrenome&background=A3E635&color=0A1E35&size=60&bold=true" 
         alt="Nome Sobrenome" 
         class="colunista-avatar">
    <div class="colunista-info">
        <h4>Nome Sobrenome</h4>
        <p>Título/Cargo<br>Especialidade</p>
        <div class="colunista-social">
            <a href="https://linkedin.com/in/perfil" target="_blank" title="LinkedIn">
                <i class="fab fa-linkedin"></i>
            </a>
            <a href="https://site.com.br" target="_blank" title="Site Pessoal">
                <i class="fas fa-globe"></i>
            </a>
            <!-- Outros links sociais (opcional) -->
            <a href="https://twitter.com/user" target="_blank" title="Twitter">
                <i class="fab fa-twitter"></i>
            </a>
        </div>
    </div>
</div>
```

### Passo 2: Usar em Posts

Ao criar um post do novo colunista:

```html
<article class="post-card" data-category="colunistas">
    <img src="imagem-post.jpg" alt="Título" class="post-image">
    <div class="post-content">
        <span class="post-category">✍️ Colunistas</span>
        <h3 class="post-title">Título do Artigo</h3>
        <div class="post-meta">
            <span><i class="fas fa-user"></i> Nome Sobrenome</span>
            <span><i class="fas fa-calendar"></i> DD Mmm YYYY</span>
        </div>
        <!-- SEM disclaimer (conteúdo humano) -->
        <p class="post-excerpt">
            Texto do artigo...
        </p>
        <a href="#" class="post-link">
            Ler mais <i class="fas fa-arrow-right"></i>
        </a>
    </div>
</article>
```

### Passo 3: Avatar Personalizado

**Opção A: UI Avatars (automático)**
```
https://ui-avatars.com/api/?name=Nome+Sobrenome&background=A3E635&color=0A1E35&size=60&bold=true
```

**Opção B: Foto Real**
```
Upload da foto para pasta /images/colunistas/
Usar: <img src="images/colunistas/nome.jpg" alt="Nome">
```

---

## 🎨 Cores dos Avatars

**Sugestão de paleta para diferenciar colunistas:**

| Colunista | Background | Uso Atual |
|-----------|------------|-----------|
| Pedro Figueira | `#A3E635` (Lime) | ✅ Em uso |
| Figa IA | `#14B8A6` (Teal) | ✅ Em uso |
| Colunista 3 | `#F59E0B` (Amber) | Disponível |
| Colunista 4 | `#8B5CF6` (Purple) | Disponível |
| Colunista 5 | `#EF4444` (Red) | Disponível |
| Colunista 6 | `#3B82F6` (Blue) | Disponível |

---

## 📝 Diferença: Colunista vs. Convidado

| Aspecto | Colunista Fixo | Convidado |
|---------|----------------|-----------|
| **Frequência** | Regular (semanal/mensal) | Esporádica (pontual) |
| **Perfil Sidebar** | ✅ Sim | ❌ Não |
| **Avatar** | ✅ Permanente | ❌ Só no artigo |
| **Bio** | ✅ Sempre visível | ❌ Só no artigo |
| **Links Sociais** | ✅ Na sidebar | ❌ Só no artigo |
| **Compromisso** | Calendário editorial | Artigo único |
| **Assinatura** | Nome + título | Nome + mini-bio no artigo |

---

## 🌟 Perfil Ideal de Colunista Fixo

### Expertise Desejada

✅ **Direitos Autorais:**
- Advogados especializados
- Gestores de associações (ABRAMUS, UBC, etc.)
- Consultores de royalties

✅ **Mercado Musical:**
- Executivos de gravadoras
- Distribuidores digitais
- Produtores musicais

✅ **Tecnologia:**
- Desenvolvedores de plataformas musicais
- Especialistas em blockchain/NFT musical
- Analistas de dados musicais

✅ **Legislação:**
- Juristas especializados em PI
- Membros de órgãos reguladores
- Pesquisadores acadêmicos

✅ **IA e Música:**
- Pesquisadores de IA aplicada à música
- Desenvolvedores de ferramentas de IA musical
- Especialistas em ética de IA criativa

---

## 📊 Estatísticas Atuais (Maio 2026)

```
Colunistas Ativos:      2
├── Humanos:            1 (Pedro Figueira)
└── Automáticos:        1 (Figa IA)

Vagas Abertas:          ∞ (ilimitado)
Convidados Publicados:  0 (sistema novo)
Artigos Totais:         6
├── Pedro Figueira:     1
└── Figa IA:            5
```

---

## 🚀 Roadmap de Colunistas

### Curto Prazo (1-2 meses)
- [ ] Recrutar 2-3 colunistas fixos especializados
- [ ] Publicar primeiros artigos de convidados
- [ ] Criar template de perfil de colunista

### Médio Prazo (3-6 meses)
- [ ] Ter 5-7 colunistas fixos ativos
- [ ] Sistema de rodízio de publicações
- [ ] Página individual para cada colunista

### Longo Prazo (6-12 meses)
- [ ] 10+ colunistas especializados
- [ ] Programa formal de convidados mensais
- [ ] Podcast/vídeo com colunistas
- [ ] Eventos ao vivo (webinars)

---

## 📞 Contato para Novos Colunistas

**Interessado em ser colunista fixo?**

📧 **Email:** pedro@amplo.app.br  
📱 **WhatsApp:** (21) 99196-6325  
🌐 **Site:** https://figa.app.br  
📝 **Formulário:** blog.html → "Enviar Artigo"

**Assunto do email:** "Proposta Colunista Fixo - [Seu Nome]"

**Incluir:**
1. Mini-currículo (expertise em direitos autorais/música)
2. Links de artigos/trabalhos anteriores
3. Proposta de frequência (semanal/quinzenal/mensal)
4. 2-3 ideias de temas para artigos
5. Links sociais (LinkedIn, site, etc.)

---

## 💡 Dicas para Colunistas

### Para Ter Sucesso

✅ **Conteúdo original** - Evite cópias, traga sua perspectiva única  
✅ **Dados e fontes** - Cite sempre fontes oficiais  
✅ **Linguagem acessível** - Explique termos técnicos  
✅ **Exemplos práticos** - Use casos reais (anonimizados)  
✅ **Regularidade** - Mantenha calendário combinado  
✅ **Engajamento** - Responda comentários (futuro)  

### Temas Sempre Bem-Vindos

📰 Mudanças na legislação de direitos autorais  
💰 Casos práticos de arrecadação/distribuição  
🤖 Impacto da IA no mercado musical  
⚖️ Jurisprudência recente sobre royalties  
🌍 Comparações internacionais de legislação  
📊 Análises de dados do mercado musical  
🎯 Dicas práticas para compositores/artistas  

---

## 🎯 Observação Importante

> **ATENÇÃO:** Atualmente (maio 2026) temos apenas **Pedro Figueira** como colunista humano fixo, **não porque o sistema seja limitado**, mas porque **ainda não temos outros profissionais disponíveis para escrever regularmente**.

> O sistema está **100% preparado** para receber múltiplos colunistas fixos. É só adicionar novos cards na sidebar seguindo o template acima! 🚀

---

## 📂 Arquivos Relacionados

- **blog.html** (linhas 1094-1139) - Seção de colunistas
- **ENTREGA-FINAL-BLOG.md** - Documentação completa do blog
- **GUIA-RAPIDO-BLOG.md** - Guia para usuários

---

**Sistema desenvolvido para escalar! 📈**

*Figa - Proteção Inteligente de Direitos Musicais*  
*Maio de 2026*
