/* script.js - SPA + templates + validação + máscaras + localStorage
   Substitua o arquivo script.js existente por este.
*/

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------
     Router / Template system
     ------------------------- */
  const app = document.getElementById("app");

  const templates = {
    home: () => `
      <section class="quem-somos">
        <h2>Quem Somos</h2>
        <p>A ONG Esperança Viva atua há mais de 10 anos transformando vidas através de projetos sociais focados em educação e cidadania.</p>
        <img src="equipe.jpeg" alt="Equipe de voluntários da ONG Esperança Viva.">
      </section>

      <section class="missao-visao">
        <h2>Missão, Visão e Valores</h2>
        <div class="grid-3">
          <article>
            <h3>Missão</h3>
            <p>Promover oportunidades para comunidades em vulnerabilidade social.</p>
          </article>
          <article>
            <h3>Visão</h3>
            <p>Ser referência nacional em inclusão social e educação comunitária.</p>
          </article>
          <article>
            <h3>Valores</h3>
            <ul>
              <li class="badge">Empatia</li>
              <li class="badge">Transparência</li>
              <li class="badge">Comprometimento</li>
            </ul>
          </article>
        </div>
      </section>

      <section class="contato">
        <h2>Contato</h2>
        <p>Email: <a href="mailto:contato@esperancaviva.org">contato@esperancaviva.org</a></p>
        <p>Telefone: (00) 12345678</p>
        <p>Endereço: Rua do Goku, N° 1986, Bairro Naruto.</p>
      </section>
    `,

    projetos: (anchor = "") => `
      <section id="espaco" class="projetos">
        <h2>Nossos Projetos</h2>
        <div class="grid-3">
          <div class="card" id="espaco-card">
            <h3>Projeto Espaço Melhor</h3>
            <p>Melhorando a infraestrutura e paisagismo da comunidade.</p>
            <img src="img/projeto1.jpeg" alt="Crianças estudando no projeto Espaço Melhor.">
            <span class="badge">Infraestrutura</span>
            <span class="badge">Comunidade</span>
          </div>

          <div class="card" id="maos">
            <h3>Projeto Mãos que Constroem</h3>
            <p>Constrói moradias para pessoas carentes.</p>
            <img src="img/projeto2.jpeg" alt="Voluntários entregando cestas básicas.">
            <span class="badge">Moradia</span>
            <span class="badge">Voluntariado</span>
          </div>

          <div class="card" id="sementes">
            <h3>Projeto Sementes do Saber</h3>
            <p>Planta mudas de árvores nativas na comunidade.</p>
            <img src="img/projeto3.jpeg" alt="Crianças estudando no projeto Sementes do Saber.">
            <span class="badge">Meio Ambiente</span>
            <span class="badge">Educação</span>
          </div>
        </div>
      </section>

      <section class="participe">
        <h2>Participe</h2>
        <p>Quer fazer parte dessa transformação? Cadastre-se como voluntário e participe dos nossos projetos.</p>
        <a href="#cadastro" class="botao" data-link>Seja um Voluntário</a>
      </section>

      <section class="doacao">
        <h2>Como Doar</h2>
        <p>Contribua com nossas causas! Aceitamos doações financeiras, materiais e serviços voluntários.</p>
        <a href="#cadastro" class="botao" data-link>Quero Doar</a>
      </section>
      ${anchor ? `<script>document.getElementById("${anchor}")?.scrollIntoView({behavior:"smooth"});</script>` : ""}
    `,

    cadastro: () => `
      <section class="formulario">
        <h2>Preencha o Formulário</h2>
        <form id="cadastro-form" novalidate>
          <fieldset>
            <legend>Informações Pessoais</legend>

            <label for="nome">Nome Completo:</label>
            <input type="text" id="nome" name="nome" required>

            <label for="email">E-mail:</label>
            <input type="email" id="email" name="email" required>

            <label for="cpf">CPF:</label>
            <input type="text" id="cpf" name="cpf" required placeholder="000.000.000-00" inputmode="numeric">

            <label for="telefone">Telefone:</label>
            <input type="tel" id="telefone" name="telefone" required placeholder="(00) 00000-0000">

            <label for="nascimento">Data de Nascimento:</label>
            <input type="date" id="nascimento" name="nascimento" required>
          </fieldset>

          <fieldset>
            <legend>Endereço</legend>

            <label for="endereco">Endereço:</label>
            <input type="text" id="endereco" name="endereco" required>

            <label for="cep">CEP:</label>
            <input type="text" id="cep" name="cep" required placeholder="00000-000">

            <label for="cidade">Cidade:</label>
            <input type="text" id="cidade" name="cidade" required>

            <label for="estado">Estado:</label>
            <input type="text" id="estado" name="estado" required>
          </fieldset>

          <input type="submit" value="Enviar Cadastro">
        </form>
      </section>
    `
  };

  function render(route, opts = {}) {
    // choose template
    let html = "";
    if (route === "projetos") html = templates.projetos(opts.anchor);
    else if (route === "cadastro") html = templates.cadastro();
    else html = templates.home();

    app.innerHTML = html;

    // after render: attach JS behaviors needed for that view
    attachCommonListeners();
    if (route === "cadastro") attachCadastroHandlers();
    if (route === "projetos" && opts.anchor) {
      // scroll to anchor if provided
      const el = document.getElementById(opts.anchor);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function getRouteFromHash() {
    const hash = location.hash || "#home";
    // handle cases like #projetos#maos or #projetos/maos
    const [main, anchor] = hash.replace(/^#/, "").split(/[\/#]/);
    if (!main) return { route: "home", anchor: null };
    return { route: main, anchor: anchor || null };
  }

  // initial render
  const initial = getRouteFromHash();
  render(initial.route, { anchor: initial.anchor });

  // listen to hash changes
  window.addEventListener("hashchange", () => {
    const r = getRouteFromHash();
    render(r.route, { anchor: r.anchor });
  });

  // intercept internal link clicks (for links with data-link attribute)
  document.body.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-link]");
    if (a) {
      e.preventDefault();
      const href = a.getAttribute("href") || "#home";
      // change hash -> triggers render by hashchange listener
      location.hash = href;
    }
  });

  /* -------------------------
     Common UI behaviors
     ------------------------- */
  function attachCommonListeners() {
    // menu toggle (responsive)
    const menuToggle = document.querySelector(".menu-toggle");
    const navUl = document.querySelector("nav ul");
    if (menuToggle && navUl) {
      const onToggle = () => navUl.classList.toggle("active");
      menuToggle.removeEventListener("click", onToggle);
      menuToggle.addEventListener("click", onToggle);
      // keyboard accessibility
      menuToggle.addEventListener("keyup", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") onToggle();
      });
    }

    // re-apply masks for inputs if present
    const cpf = document.getElementById("cpf");
    const telefone = document.getElementById("telefone");
    const cep = document.getElementById("cep");
    if (cpf) applyMask(cpf, "###.###.###-##");
    if (telefone) applyMask(telefone, "(##) #####-####");
    if (cep) applyMask(cep, "#####-###");
  }

  /* -------------------------
     Masks
     ------------------------- */
  function applyMask(input, pattern) {
    // remove any previous listener by cloning node
    const newInput = input.cloneNode(true);
    input.parentNode.replaceChild(newInput, input);
    input = newInput;

    input.addEventListener("input", () => {
      let valor = input.value.replace(/\D/g, "");
      let novo = "";
      let i = 0;
      for (let c of pattern) {
        if (c === "#") {
          if (valor[i]) novo += valor[i++];
          else break;
        } else novo += c;
      }
      input.value = novo;
    });
  }

  /* -------------------------
     Cadastro: validação + storage
     ------------------------- */
  function attachCadastroHandlers() {
    const form = document.getElementById("cadastro-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = {
        nome: form.nome.value.trim(),
        email: form.email.value.trim(),
        cpf: form.cpf.value.trim(),
        telefone: form.telefone.value.trim(),
        nascimento: form.nascimento.value,
        endereco: form.endereco.value.trim(),
        cep: form.cep.value.trim(),
        cidade: form.cidade.value.trim(),
        estado: form.estado.value.trim(),
        criadoEm: new Date().toISOString()
      };

      // validação
      const errors = validateCadastro(data);
      if (errors.length > 0) {
        // mostrar todas as mensagens para o usuário
        errors.forEach(err => showToast(err, "alert"));
        // também marcar campos inválidos
        markInvalidFields(form, errors);
        return;
      }

      // salvar em localStorage
      try {
        const key = "esperancaviva_cadastros_v1";
        const stored = JSON.parse(localStorage.getItem(key) || "[]");
        stored.push(data);
        localStorage.setItem(key, JSON.stringify(stored, null, 2));
        showToast("Cadastro enviado com sucesso!", "success");
        form.reset();
      } catch (err) {
        console.error(err);
        showToast("Erro ao salvar cadastro. Tente novamente.", "alert");
      }
    });
  }

  function markInvalidFields(form, errors) {
    // simple approach: if error message references a field name, add class
    const fields = ["nome","email","cpf","telefone","nascimento","endereco","cep","cidade","estado"];
    // clear previous invalids
    fields.forEach(f => form[f] && form[f].classList.remove("invalid-field"));

    errors.forEach(msg => {
      const lower = msg.toLowerCase();
      for (let f of fields) {
        if (lower.includes(f)) {
          form[f] && form[f].classList.add("invalid-field");
        }
      }
    });
  }

  function validateCadastro(d) {
    const errs = [];

    // required
    const required = ["nome","email","cpf","telefone","nascimento","endereco","cep","cidade","estado"];
    required.forEach(f => {
      if (!d[f] || String(d[f]).trim() === "") errs.push(`O campo "${f}" é obrigatório.`);
    });

    // email
    if (d.email && !validateEmail(d.email)) errs.push("E-mail inválido.");

    // cpf (format and check digits)
    const cpfDigits = (d.cpf || "").replace(/\D/g, "");
    if (cpfDigits.length !== 11 || !validateCPF(cpfDigits)) errs.push("CPF inválido.");

    // telefone: at least 10-11 digits (DDD + 8/9 números)
    const telDigits = (d.telefone || "").replace(/\D/g, "");
    if (!(telDigits.length === 10 || telDigits.length === 11)) errs.push("Telefone inválido. Use DDD + número (10 ou 11 dígitos).");

    // cep: 8 digits
    const cepDigits = (d.cep || "").replace(/\D/g, "");
    if (cepDigits.length !== 8) errs.push("CEP inválido. Deve conter 8 dígitos.");

    // nascimento: não futuro e idade mínima 13 anos (ex.: voluntário menor?)
    if (d.nascimento) {
      const nasc = new Date(d.nascimento);
      const hoje = new Date();
      if (isNaN(nasc.getTime())) errs.push("Data de nascimento inválida.");
      else if (nasc > hoje) errs.push("Data de nascimento não pode estar no futuro.");
      else {
        const idade = calcIdade(nasc, hoje);
        if (idade < 13) errs.push("Idade mínima para cadastro: 13 anos.");
      }
    }

    return errs;
  }

  function validateEmail(email) {
    // regex simples
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function calcIdade(nasc, hoje) {
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--;
    return idade;
  }

  function validateCPF(cpf) {
    // cpf must be 11 digits string
    if (typeof cpf !== "string") return false;
    cpf = cpf.replace(/\D/g, "");
    if (cpf.length !== 11) return false;
    // reject repeated sequences
    if (/^(\d)\1+$/.test(cpf)) return false;

    const calc = (t) => {
      let sum = 0;
      for (let i = 0; i < t - 1; i++) sum += parseInt(cpf.charAt(i)) * (t - i);
      let resto = (sum * 10) % 11;
      if (resto === 10) resto = 0;
      return resto;
    };

    const d1 = calc(10);
    const d2 = calc(11);
    return d1 === parseInt(cpf.charAt(9)) && d2 === parseInt(cpf.charAt(10));
  }

  /* -------------------------
     Toast / Alert messages
     ------------------------- */
  function showToast(message, type = "info", duration = 4000) {
    const container = document.getElementById("toast-container");
    if (!container) return alert(message);

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.style.minWidth = "220px";
    toast.style.marginTop = "8px";
    toast.style.padding = "10px";
    toast.style.borderRadius = "8px";
    toast.style.boxShadow = "0 4px 10px rgba(0,0,0,0.12)";
    toast.style.background = type === "success" ? "linear-gradient(90deg,#27ae60,#2ecc71)" :
                      type === "alert" ? "linear-gradient(90deg,#e74c3c,#f39c12)" :
                      "linear-gradient(90deg,#3498db,#3aa0ff)";
    toast.style.color = "#fff";
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = "opacity 300ms, transform 300ms";
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      setTimeout(() => container.removeChild(toast), 350);
    }, duration);
  }

  /* -------------------------
     End of script
     ------------------------- */
  // small UX: keyboard navigation for menu close on click outside
  document.addEventListener("click", (ev) => {
    const navUl = document.querySelector("nav ul");
    const menuToggle = document.querySelector(".menu-toggle");
    if (!navUl || !menuToggle) return;
    if (!navUl.contains(ev.target) && !menuToggle.contains(ev.target)) {
      navUl.classList.remove("active");
    }
  });

  // add CSS rule for invalid-field to help UX
  (function addInvalidFieldStyle() {
    const style = document.createElement("style");
    style.innerHTML = `
      .invalid-field { outline: 2px solid #e74c3c; background: #fff7f7; }
      .toast { font-weight: 600; }
    `;
    document.head.appendChild(style);
  })();
});
