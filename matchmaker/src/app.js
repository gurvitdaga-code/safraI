document.documentElement.classList.add('js');
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open')));
const demo=document.querySelector('#demo');
if(demo){
  const them=demo.querySelector('#them'),out=demo.querySelector('.result');
  demo.addEventListener('change',()=>{
    const you=demo.elements.you.value;
    them.disabled=you!=='yes';
    if(you!=='yes')them.querySelectorAll('input').forEach(i=>i.checked=false);
    const t=demo.elements.them.value;
    out.classList.toggle('yes',you==='yes'&&t==='yes');
    out.textContent=you==='no'?'It ends here. They are never asked, and you owe nobody a reason.'
      :!t?'Now they are asked, privately. Try answering for them.'
      :t==='no'?'It ends here, quietly. You are told it is not going ahead, and nothing else.'
      :'Two yeses. Now the introduction is made, and you both learn who the other person is.';
  });
}
