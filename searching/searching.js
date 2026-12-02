var i = 0;

const buttonProps = [
    {
        id: 'YESearth',
        text: 'YESearth',
        route: './no-earth/noearth.html',
    },
    {
        id: 'edibles',
        text: '3Dibles',
        route: './3Dibles/3Dibles.html',
    },
    {
        id: 'infertile',
        text: '(in)fertile',
        route: './infertile/infertile.html',
    },
    {
        id: 'androids',
        text: 'androids',
        route: './androids/androids.html',
    },
    {
        id: 'cloud',
        text: 'cloud',
        route: './cloud/cloud.html',
    },
]

function move() {
  if (i === 0) {
    i = 1;
    var elem = document.getElementById("myBar");
    var width = 0;
    var id = setInterval(frame, 10);
    function frame() {
      if (width >= 100) {
        clearInterval(id);
        i = 0;
        try { sessionStorage.setItem('arquivosCarregados', '1') } catch (e) {}
        showFiles()

      } else {
        width++;
        elem.style.width = width + "%";
        elem.innerHTML = width + "%";
      }
    }
  }
} 

function showFiles() {
    var buttonsDiv = document.getElementById('buttons-div')
    if (buttonsDiv.children.length > 0) return
    buttonProps.forEach(({id, text, route}) => createNavigationButton(id, text, route, buttonsDiv))
}

// Ao voltar de um arquivo, mostra os arquivos já carregados
document.addEventListener('DOMContentLoaded', function () {
    var carregados = false
    try { carregados = sessionStorage.getItem('arquivosCarregados') === '1' } catch (e) {}
    if (carregados) {
        var elem = document.getElementById('myBar')
        elem.style.width = '100%'
        elem.innerHTML = '100%'
        i = 1
        showFiles()
    }
})

function createNavigationButton(id, text, route, parent) {
    var button = document.createElement('button')
    button.id = id
    button.innerText = text
    parent.appendChild(button)

    button.addEventListener('click', (event) => {
        event.preventDefault()
        window.location.replace(route)
    })
}
