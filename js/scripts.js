'use strict';

document.addEventListener('DOMContentLoaded', () => {
   const form = document.getElementById('main-form');
   const audioSound = document.getElementById('audio-sound');


   const inputs = {
      days: document.getElementById('days'),
      hours: document.getElementById('hours'),
      minutes: document.getElementById('minutes'),
      seconds: document.getElementById('seconds')
   };

   const displays = {
      days: document.getElementById('day'),
      hours: document.getElementById('hour'),
      minutes: document.getElementById('minute'),
      seconds: document.getElementById('second')
   };

   const secondsPerMinute = 60;
   const secondsPerHour = 60 * secondsPerMinute;
   const secondsPerDay = 24 * secondsPerHour;

   let intervalId = null;

   function updateInputState(input) {
      const hasContent = input.value.trim() !== '' || input.validity.badInput;
      input.classList.toggle('has-content', hasContent);
   }


   Object.values(inputs).forEach((input) => {
      updateInputState(input);

      input.addEventListener('input', () => updateInputState(input));
      input.addEventListener('blur', () => updateInputState(input));
   });

   function formatNumber(value) {
      return String(value).padStart(2, '0');
   }

   function updateDisplay(totalSeconds) {
      const days = Math.floor(totalSeconds / secondsPerDay);
      const hours = Math.floor((totalSeconds % secondsPerDay) / secondsPerHour);
      const minutes = Math.floor((totalSeconds % secondsPerHour) / secondsPerMinute);
      const seconds = totalSeconds % secondsPerMinute;

      displays.days.textContent = formatNumber(days);
      displays.hours.textContent = formatNumber(hours);
      displays.minutes.textContent = formatNumber(minutes);
      displays.seconds.textContent = formatNumber(seconds);
   }

   function stopTimer() {
      if (intervalId !== null) {
         clearInterval(intervalId);
         intervalId = null;
      }
   }

   form.addEventListener('submit', (event) => {
      event.preventDefault();

      const inputElements = Object.values(inputs);

      if (inputElements.some((input) => input.validity.badInput)) {
         swal('Invalid Entry', 'Enter Non-negative Whole Numbers Only!', 'error')
         return;
      }

      if (inputElements.every((input) => input.value.trim() === '')) {
         swal('Invalid Entry', 'Enter At Least One Value For The Timer!', 'error');
         return;
      }

      const values = inputElements.map((input) =>
         input.value.trim() === '' ? 0 : Number(input.value)
      );

      if (values.some((value) => !Number.isSafeInteger(value) || value < 0)) {
         swal('Invalid Entry', 'Enter Non-negative Whole Numbers Only!', 'error')
         return;
      }




      const [days, hours, minutes, seconds] = values;
      const totalSeconds =
         days * secondsPerDay +
         hours * secondsPerHour +
         minutes * secondsPerMinute +
         seconds;

      if (!Number.isSafeInteger(totalSeconds) || totalSeconds <= 0) {
         swal('Invalid Entry', 'Enter A Valid Duration Greater Than Zero!', 'error')
         return;
      }

      const endTime = Date.now() + totalSeconds * 1000;

      if (!Number.isSafeInteger(endTime)) {
         swal('Invalid Entry', 'The Duration Is Too Large!', 'error')
         return;
      }

      stopTimer();
      updateDisplay(totalSeconds);

      intervalId = setInterval(() => {
         const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
         updateDisplay(remaining);

         if (remaining === 0) {
            stopTimer();

            audioSound.currentTime = 0;
            audioSound.play().catch((error) => {
               console.warn('Could not play the bell sound:', error);
            });
         }
      }, 250);
   });

   form.addEventListener('reset', () => {
      stopTimer();
      updateDisplay(0);

      // The browser restores the fields' default values after the reset event.
      setTimeout(() => {
         Object.values(inputs).forEach(updateInputState);
      }, 0);
   });
});