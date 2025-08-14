$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  // Clica no envelope ou botão "Abrir"
  envelope.click(function () {
    open();
  });
  btn_open.click(function () {
    open();
  });

  // Botão "Fechar"
  btn_reset.click(function () {
    close();
  });

  function open() {
    envelope.addClass("open").removeClass("close");
  }

  function close() {
    envelope.addClass("close").removeClass("open");

    // Cria o popup personalizado
    const mensagem = document.createElement("div");
    mensagem.innerHTML = `
      <div style="
        position: fixed;
        top: 0; left: 0;
        width: 100vw; height: 100vh;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;">
        
        <div style="
          background: white;
          padding: 30px;
          border-radius: 10px;
          text-align: center;
          font-family: sans-serif;">
          
          <p style="font-size: 18px; color: #6b1064; margin-bottom: 20px;">
           Pensou que era só isso? KKKKKKKKKKKK<br>
           <img src="imagens/fig.gif" alt="Um GIF animado" >
          </p>
          <button id="irPagina" style="
            background-color: #6b1064;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            font-family: abelha;
            cursor: pointer;">
            next!
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(mensagem);

    // Redireciona ao clicar no botão
    document.getElementById("irPagina").onclick = function () {
      window.location.href = "page2.html"; 
    };
  }
});


