let salario = 0;
let gastos = [];

document.addEventListener('DOMContentLoaded', () => {
  const formSalario = document.getElementById('form-salario');
  const formGasto = document.getElementById('form-gasto');
  const inputSalario = document.getElementById('salario');
  const inputGasto = document.getElementById('gasto');
  const listaGastos = document.getElementById('lista-gastos');
  const btnAnalisar = document.getElementById('analisar');
  const btnLimpar = document.getElementById('limpar');
  const resultado = document.getElementById('resultado');

  const dadosSalvos = JSON.parse(localStorage.getItem('dadosGastos'));
  if (dadosSalvos) {
    salario = dadosSalvos.salario;
    gastos = dadosSalvos.gastos;
    inputSalario.value = salario;
    atualizarLista();
  }

  formSalario.addEventListener('submit', (e) => {
    e.preventDefault();
    salario = parseFloat(inputSalario.value);
    salvarNoLocalStorage();
    resultado.textContent = "Salário salvo com sucesso!";
    resultado.style.color = "lightblue";
  });

  formGasto.addEventListener('submit', (e) => {
    e.preventDefault();
    const valor = parseFloat(inputGasto.value);
    if (!isNaN(valor)) {
      gastos.push(valor);
      inputGasto.value = '';
      atualizarLista();
      salvarNoLocalStorage();
    }
  });

  btnAnalisar.addEventListener('click', () => {
    const totalGastos = gastos.reduce((acc, val) => acc + val, 0);
    if (salario === 0) {
      resultado.textContent = "Informe seu salário antes de analisar os gastos.";
      resultado.style.color = "yellow";
      return;
    }

    if (totalGastos < salario) {
      resultado.textContent = `Parabéns! Você economizou R$ ${(salario - totalGastos).toFixed(2)}.`;
      resultado.style.color = "lightgreen";
    } else if (totalGastos > salario) {
      resultado.textContent = `Atenção! Você gastou R$ ${(totalGastos - salario).toFixed(2)} a mais do que ganha.`;
      resultado.style.color = "red";
    } else {
      resultado.textContent = "Você gastou exatamente o que ganha.";
      resultado.style.color = "white";
    }
  });

  btnLimpar.addEventListener('click', () => {
    Swal.fire({
      title: 'Tem certeza?',
      text: 'Todos os gastos serão apagados.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sim, apagar tudo!'
    }).then((result) => {
      if (result.isConfirmed) {
        limparGastos();
        Swal.fire('Apagado!', 'Todos os gastos foram removidos.', 'success');
      }
    });    
  });

  function atualizarLista() {
    listaGastos.innerHTML = "<h3>Gastos Adicionados:</h3>";
    gastos.forEach((gasto, index) => {
      const p = document.createElement('p');
      p.textContent = `Gasto ${index + 1}: R$ ${gasto.toFixed(2)}`;
      listaGastos.appendChild(p);
    });
  }

  function salvarNoLocalStorage() {
    const dados = {
      salario,
      gastos
    };
    localStorage.setItem('dadosGastos', JSON.stringify(dados));
  }

  function limparGastos() {
    gastos = [];
    atualizarLista();
    salvarNoLocalStorage();
    resultado.textContent = "Todos os gastos foram removidos.";
    resultado.style.color = "orange";
  }
});
