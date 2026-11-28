# 🐾 Site Institucional e Agendamento — Dra. Rosilene Cardozo (Médica Veterinária)

Projeto desenvolvido para a disciplina de **Projeto Integrador II** do curso de **Tecnologia em Análise e Desenvolvimento de Sistemas (ADS)** da **FATEC São José do Rio Preto (2026)**.

🔗 **Acesse o projeto online:** [Clique aqui para visualizar](https://lanabeatrizt.github.io/Projeto-Integrador-II/)

---

## 📋 Sobre o Projeto

A médica veterinária **Dra. Rosilene Cardozo** atua com atendimentos a domicílio e tem como objetivo expandir sua presença digital para consolidar sua marca.

Este projeto propõe uma aplicação web responsiva que funciona como vitrine profissional, canal de divulgação de conteúdos educativos (blog) e sistema de agendamento de consultas, contando ainda com um painel administrativo para gestão da agenda e das publicações.

---

## ✨ Funcionalidades

### 🌐 Site Público (`index.html`)
Desenvolvido no formato **SPA (*Single Page Application*)** com navegação dinâmica via *hash routing* (`#/inicio`, `#/sobre`, `#/blog`, `#/servicos`, `#/contato`, `#/agendar`):

- **Início:** Apresentação da profissional, dica da semana e atalhos rápidos para serviços e agendamento.
- **Sobre Mim:** Trajetória, formação, especialização e propósito do atendimento humanizado.
- **Serviços:** Catálogo completo (Consulta Geral, Vacinação, Exame de Sangue, Hotelzinho Domiciliar e HomePet) com pré-seleção automática ao clicar em agendar.
- **Blog:** Exibição de postagens com filtros por categoria (*Prevenção* e *Cuidados*), leitura em modal (`<dialog>`) e sincronização com posts publicados no painel da doutora.
- **Contato:** Informações do consultório, integração com Google Maps e formulário com máscara de telefone e validação em tempo real.
- **Agendamento e Login do Cliente:** Alternância entre **Novo Cadastro** e **Já tenho conta**, validação de campos, bloqueio de datas passadas e domingos, preenchimento automático de e-mail após o login e persistência simulada via `localStorage`.

### 🔐 Painel Administrativo (`loginAdm.html`)
- Autenticação de acesso para a profissional.
- **Gestão de Agendamentos:** Visualização, busca por paciente, filtros por data e status (*Pendente*, *Confirmado*, *Cancelado*).
- **Gestão de Publicações:** Criação e gerenciamento de artigos do blog (*Publicado* ou *Rascunho*).

---

## 🛠️ Tecnologias e Ferramentas

**Desenvolvimento Web**
- HTML5 semântico
- CSS3 (Variáveis CSS, Flexbox, Grid e Design Responsivo)
- JavaScript (ES6+, manipulação de DOM, validações e `localStorage`)

**Modelagem, Design e Banco de Dados**
- **Prototipação:** Figma
- **Engenharia de Software:** UML (Umbrello) e BPMN 2.0 (BPMN.io / Draw.io)
- **Banco de Dados:** Modelagem Conceitual (DER), Modelo Relacional e SQL Server
- **Ambiente de Desenvolvimento:** Visual Studio Code

---

## 📂 Estrutura de Pastas

```text
├── index.html          # Site principal (SPA)
├── loginAdm.html       # Painel administrativo da veterinária
├── css/
│   ├── index.css       # Estilos do site principal
│   └── loginAdm.css    # Estilos do painel administrativo
├── js/
│   ├── scriptIndex.js  # Roteamento, validações, blog e agendamento
│   └── scriptAdm.js    # Lógica do painel administrativo
└── img/                # Imagens e identidade visual
```

---

## 🚀 Como executar localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/lanabeatrizt/Projeto-Integrador-II.git
   ```
2. Abra a pasta do projeto no **Visual Studio Code**.
3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server**.

> **Nota:** Como o projeto utiliza `localStorage` para simular o banco de dados no front-end, os cadastros, agendamentos e publicações ficam salvos localmente no navegador em uso.

---

## 👥 Autores (Grupo 5)

- **Anna Beatriz Gonçalves da Silva**
- **Henrique Martins**
- **Lana Beatriz Thomé**

### 🎓 Orientação Acadêmica — FATEC São José do Rio Preto
- **Projeto Integrador II:** Prof. Dr. Lucimar Sasso Vieira
- **Desenvolvimento Web:** Prof. Dr. Mário Henrique de Souza Pardo
- **Engenharia de Software II:** Prof. Dr. Djalma Domingos da Silva
- **Banco de Dados:** Prof. Dr. Sérgio Ricardo Borges Júnior

---

## 📄 Licença

Projeto desenvolvido exclusivamente para fins acadêmicos, com autorização da Dra. Rosilene Cardozo.
