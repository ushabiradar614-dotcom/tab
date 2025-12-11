const cl = console.log;




const lis = [...document.querySelectorAll('.tabHeadding li')]


const onTabClick = (eve) => {
    let activeCard = document.querySelector('.tabContent .card.active')
    activeCard.classList.remove('active')
    let activeLi = document.querySelector('.tabHeadding li.active')
    activeLi.classList.remove('active')
    
    eve.target.classList.add('active')



    let getId = eve.target.getAttribute('data-id');
    cl(getId)

document.getElementById(getId).classList.add('active')
}


lis.forEach(li =>{
    cl(li)

li.addEventListener("click", onTabClick)
})