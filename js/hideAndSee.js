passhide1 = document.querySelector('#hide1');
passhide1.addEventListener('click',function(){
    input_type1.type = 'text';
    view1.style.display ='block';
    hide1.style.display = 'none';
})
passhow = document.querySelector('#view1');
passhow.addEventListener('click',function(){
    input_type1.type = 'password';
    view1.style.display ='none';
    hide1.style.display = 'block';
})
// NOW FOR CONFIRM PASSWORD

passhide2 = document.querySelector('#hide2');
passhide2.addEventListener('click',function(){
    input_type2.type ='text';
    view2.style.display = 'block';
    hide2.style.display = 'none';
})
pass2show = document.querySelector('#view2');
pass2show.addEventListener('click',function(){
    input_type2.type = 'password';
    view2.style.display = 'none';
    hide2.style.display = 'block';
})