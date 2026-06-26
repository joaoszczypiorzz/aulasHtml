function alertaMsg() {
  const inputNome = document.getElementById('nome');
  const inputEmail = document.getElementById('email');
  const inputAssunto = document.getElementById('assunto');
  const inputMensagem = document.getElementById('mensagem');
  
  const formulario = document.getElementById('formContato');
  const botaoEnviar = document.querySelector('.btn-enviar');
  const name = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const assunto = inputAssunto.value.trim();
  const mensagem = inputMensagem.value.trim();

  if (name === "" || email === "" || assunto === "" || mensagem === "") {
    window.alert('O formulário precisa estar completamente preenchido para ser enviado!');
    return;
  }

  
  botaoEnviar.disabled = true; 
  botaoEnviar.classList.add('loading'); 
  botaoEnviar.innerText = 'Enviando...'; 

  // Simula o tempo de envio (5 segundos) usando o setTimeout
  setTimeout(() => {
    window.alert(`Olá ${name}, sua mensagem foi enviada com sucesso!`);
    formulario.reset();
    botaoEnviar.disabled = false;
    botaoEnviar.classList.remove('loading');
    botaoEnviar.innerText = 'Enviar Mensagem';

  }, 3000);
}