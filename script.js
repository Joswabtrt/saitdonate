document.querySelectorAll('.buy').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const toast=document.getElementById('toast');
    toast.textContent='Вы выбрали привилегию '+btn.dataset.name;
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),2200);
  });
});
