let $ = document
const imgWrapper = $.querySelector('.img_wrapper')
const input = $.querySelector('.input')
const btnElm = $.querySelector('.btn')
input.focus()
btnElm.addEventListener('click',Generator)
function Generator(){
    const inputValue = input.value
    const imgElm = $.createElement('img')
    imgElm.src = `https://api.qrserver.com/v1/create-qr-code/?data=${inputValue}&amp;size=100x100`;
    imgElm.classList.add('Styleimg')
    imgElm.style.backgroundColor='white'
    imgWrapper.append(imgElm)   
}


