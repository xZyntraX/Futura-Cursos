let Time = 6 /* segundos */
let show = true
function showToast(message) {
    let Div = document.getElementById('Notify-Div');
    let Textl = document.getElementById('Text-notify');
    if (Div.style.display !== 'block' && show == true){
        show = false
        Textl.innerHTML = message;
        Div.style.display = 'block';
        setTimeout(() => {
            Div.style.opacity = 1;
        }, 300);
        setTimeout(() => {
            Div.style.opacity = 0;
            setTimeout(() => {
                Div.style.display = 'none';
                show = true
            }, 500);
        }, Time*1000);
    }else{
        console.error('ja existe uma mensagem.');
    }


};

document.getElementById('BTN-CTT').addEventListener('click', () => {
    const name = document.getElementById('Name-CTT').value;
    const email = document.getElementById('Email-CTT').value;
    const fone = document.getElementById('Fone-CTT').value;
    const message = document.getElementById('MSG-CTT').value;

    if (name === "" || email === "" || fone === "" || message === "") {
        showToast('Você não preencheu todos os campos!');
    } else {
        const formulario = {
            nome: name,
            email: email,
            telefone: fone,
            mensagem: message,
        };

        console.log(formulario);
        showToast('Suas informações foram enviadas. Aguarde entre 1 a 3 dias úteis.');
        document.getElementById('Name-CTT').value = "";
        document.getElementById('Email-CTT').value = "";
        document.getElementById('Fone-CTT').value = "";
        document.getElementById('MSG-CTT').value = "";
        document.getElementById('Name-CTT').disabled = true;
        document.getElementById('Email-CTT').disabled = true;
        document.getElementById('Fone-CTT').disabled = true;
        document.getElementById('MSG-CTT').disabled = true;
        document.getElementById('BTN-CTT').disabled = true
    }
});

document.getElementById('BTN-Foo').addEventListener('click', () => {
    const email_footer = document.getElementById('Email-Footer').value;

    if (email_footer === "") {
        showToast('Você não preencheu todos os campos!');
        
    } else {
        const form_FOO = {
            email_UP: email_footer,
        };

        console.log(form_FOO);
        showToast('Agora você será notificado sobre todos os nossos cursos e ofertas.');
        document.getElementById('BTN-Foo').disabled = true;
        document.getElementById('Email-Footer').value = "";
        document.getElementById('Email-Footer').disabled = true
    }
});

document.getElementById('BTN-Notfy').addEventListener('click', () => {
    let Div = document.getElementById('Notify-Div');
    setTimeout(() => {
        Div.style.opacity = 0;
        setTimeout(() => {
            Div.style.display = 'none';
            show = true
        }, 150);
    }, 100);

});

