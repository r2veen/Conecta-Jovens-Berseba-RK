/**
 * Script principal do site Conecta Jovens Berseba RK.
 * Estruturado em funções modulares para funcionar com segurança em qualquer página.
 */

function formatarTelefone(valor) {
    const digitos = valor.replace(/\D/g, '').slice(0, 11);

    if (digitos.length <= 2) {
        return digitos ? `(${digitos}` : '';
    }
    if (digitos.length <= 7) {
        return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
    }
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

function initMascaraWhatsapp() {
    const campoWhatsapp = document.getElementById('whatsapp');
    if (!campoWhatsapp) return;

    campoWhatsapp.addEventListener('input', (event) => {
        event.target.value = formatarTelefone(event.target.value);
    });
}

function initCadastroForm() {
    const form = document.getElementById('form-cadastro');
    const mensagemSucesso = document.getElementById('mensagem-sucesso');
    if (!form || !mensagemSucesso) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('nome')?.value.trim() || 'Jovem';
        const primeiroNome = nome.split(' ')[0];

        mensagemSucesso.textContent = `Cadastro de ${primeiroNome} registrado! Em breve entraremos em contato.`;
        mensagemSucesso.hidden = false;
        form.reset();
    });
}

function initAnimacaoCards() {
    const cards = document.querySelectorAll('.card-acesso');
    if (!cards.length || typeof Element.prototype.animate !== 'function') return;

    const prefereMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefereMovimentoReduzido) return;

    cards.forEach((card, indice) => {
        card.animate(
            [
                { opacity: 0, transform: 'translateY(16px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ],
            {
                duration: 450,
                delay: indice * 90,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'backwards'
            }
        );
    });
}

function initCliqueCards() {
    const cards = document.querySelectorAll('.card-acesso');
    if (!cards.length) return;

    cards.forEach((card) => {
        card.addEventListener('click', (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const destino = card.getAttribute('href');
            if (!destino) return;

            card.classList.add('card-ativo');

            if (card.target === '_blank' || destino.startsWith('#')) {
                setTimeout(() => card.classList.remove('card-ativo'), 350);
                return;
            }

            event.preventDefault();
            setTimeout(() => {
                window.location.href = destino;
            }, 180);
        });
    });

    window.addEventListener('pageshow', () => {
        cards.forEach((card) => card.classList.remove('card-ativo'));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMascaraWhatsapp();
    initCadastroForm();
    initAnimacaoCards();
    initCliqueCards();
});
