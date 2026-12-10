'use strict';


document.addEventListener('DOMContentLoaded', () => {
   console.log('DOMContentLoaded has loaded!');
   /************************* label effect-07 *************************/
   const inputs = document.querySelectorAll('.effect-07');

   function updateInputState(input) {
      input.classList.toggle('has-content', input.value.trim() !== '');
   }

   inputs.forEach((input) => {
      updateInputState(input); // Handles values already present on load.

      input.addEventListener('input', () => {
         updateInputState(input);
      });

      input.addEventListener('blur', () => {
         updateInputState(input);
      });
   });
});