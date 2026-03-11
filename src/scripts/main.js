document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const botoes = document.querySelectorAll('button');

    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            const valor = botao.getAttribute('data-value');
            const acao = botao.getAttribute('data-action');
            
            // Pega o número atual do display para funções matemáticas
            const valorAtual = parseFloat(display.value);

            // Números e operadores (+, -, *, /)
            if (valor) {
                display.value += valor;
            }

            // Ações Especiais
            if (acao) {
                switch (acao) {
                    case 'limpar':
                        display.value = '';
                        break;

                    case 'calcular':
                        try {
                            if (display.value.trim() === '') return;
                            // Calcula a expressão de forma mais segura
                            const resultado = Function('"use strict";return (' + display.value + ')')();
                            display.value = Number.isInteger(resultado) ? resultado : resultado.toFixed(4);
                        } catch {
                            display.value = 'Erro';
                        }
                        break;

                    case 'raiz':
                        if (!isNaN(valorAtual)) {
                            display.value = Math.sqrt(valorAtual).toFixed(4);
                        }
                        break;

                    case 'sin':
                        if (!isNaN(valorAtual)) {
                            // Converte graus para radianos: (graus * PI / 180)
                            display.value = Math.sin(valorAtual * Math.PI / 180).toFixed(4);
                        }
                        break;

                    case 'cos':
                        if (!isNaN(valorAtual)) {
                            display.value = Math.cos(valorAtual * Math.PI / 180).toFixed(4);
                        }
                        break;

                    case 'tan':
                        if (!isNaN(valorAtual)) {
                            display.value = Math.tan(valorAtual * Math.PI / 180).toFixed(4);
                        }
                        break;
                }
            }
        });
    });
});

