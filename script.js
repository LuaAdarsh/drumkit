document.addEventListener('DOMContentLoaded', () => {

   const key = document.querySelectorAll('.key');

   document.addEventListener('keydown', (e) => {

      console.log(e.keyCode);

      const audio = document.getElementById(e.keyCode);
      console.log(audio);

      if (!audio) {
         return;
      }

      audio.currentTime = 0;
      audio.play();
   });

   
   key.forEach((singleKey) => {
    singleKey.addEventListener('click', () => {
        const keyCode = singleKey.dataset.key;


        
        console.log(keyCode);

        const audio = document.getElementById(keyCode);

        if(!audio) {
         return;
        }
        singleKey.classList.add('playing')
         audio.currentTime = 0;
      audio.play();
    })

    singleKey.addEventListener('transitionend', () => {
   singleKey.classList.remove('playing');
})
})

});