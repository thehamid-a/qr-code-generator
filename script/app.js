let $ = document
const input = $.querySelector('.input')
const btnElm = $.querySelector('.btn')

btnElm.addEventListener('click',()=>{
    const inputValue = input.value
    console.log(inputValue);
    
})
