

document.addEventListener('DOMContentLoaded', () => {
 
  const form = document.getElementById('cadastroForm');
  if(form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const cpf = form.cpf.value.trim();
      const telefone = form.telefone.value.trim();

      let mensagens = [];

      if(nome.length < 3) mensagens.push("O nome deve ter pelo menos 3 caracteres.");
      if(!email.includes('@')) mensagens.push("E-mail inválido.");
      if(!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf)) mensagens.push("CPF inválido. Use 000.000.000-00");
      if(!/^\(\d{2}\) \d \d{4}-\d{4}$/.test(telefone)) mensagens.push("Telefone inválido. Use (00) 0 0000-0000");

      if(mensagens.length > 0){
        alert(mensagens.join('\n'));
      } else {
        alert("Cadastro enviado com sucesso!");
        form.reset();
      }
    });
  }

  
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      
    });
  });
});
