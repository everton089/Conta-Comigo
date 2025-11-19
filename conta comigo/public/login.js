const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');

    tabLogin.onclick = () => { formLogin.style.display='block'; formRegister.style.display='none'; };
    tabRegister.onclick = () => { formLogin.style.display='none'; formRegister.style.display='block'; };

   // login
document.getElementById('btn-login').addEventListener('click', async () => {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const msg = document.getElementById('login-msg');
  msg.textContent = '';
  if (!username || !password) {
    msg.textContent = 'Preencha usuário e senha';
    msg.className = 'message error';
    return;
  }

  try {
    const res = await fetch('http://localhost:5000/login', {  // <-- corrigido aqui
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (res.ok) {
      msg.className = 'message';
      msg.textContent = 'Login bem-sucedido! Redirecionando...';
      setTimeout(() => { window.location.href = '/'; }, 800);
    } else {
      msg.className = 'message error';
      msg.textContent = data.error || 'Erro no login';
    }
  } catch (err) {
    msg.className = 'message error';
    msg.textContent = 'Erro na comunicação com o servidor';
  }
});


    // register
    document.getElementById('btn-register').addEventListener('click', async () => {
      const username = document.getElementById('reg-username').value.trim();
      const password = document.getElementById('reg-password').value;
      const fullname = document.getElementById('reg-fullname').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const msg = document.getElementById('reg-msg');
      msg.textContent = '';
      if (!username || !password) { msg.textContent='Usuário e senha são obrigatórios'; msg.className='message error'; return; }

      try {
        const res = await fetch('/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password, fullname, email })
        });
        const data = await res.json();
        if (res.ok) {
          msg.className='message';
          msg.textContent = 'Conta criada com sucesso! Faça login.';
          // ir para aba login
          tabLogin.click();
        } else {
          msg.className='message error';
          msg.textContent = data.error || 'Erro ao criar conta';
        }
      } catch (err) {
        msg.className='message error';
        msg.textContent = 'Erro na comunicação com o servidor';
      }
    });
    