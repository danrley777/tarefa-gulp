(function () {
  function resumoImagens(total) {
    const msg = `Total de imagens processadas: ${total}`;
    console.log(msg);
    return msg;
  }

  window.resumoImagens = resumoImagens;
})();
