(() => {
  const $ = selector => document.querySelector(selector);

  const form = $('#offlineBooking'),
    date = $('#offlineDate'),
    feedback = $('#offlineFeedback');

  if (date) {
    date.min = new Date().toISOString().slice(0, 10);
    date.value = date.min;
  }

  const reset = () => {
    form.reset();
    date.value = date.min;
  };

  $('#resetOfflineBooking')?.addEventListener('click', () => {
    reset();
    feedback.textContent = 'The form has been cleared. You can enter a new booking.';
  });

  form?.addEventListener('submit', event => {
    event.preventDefault();

    localStorage.setItem('spacioOfflineBooking', JSON.stringify({
      space: $('#offlineSpace').value,
      date: date.value,
      time: $('#offlineTime').value,
      duration: $('#offlineDuration').value,
      name: $('#offlineName').value,
      email: $('#offlineEmail').value,
      goal: $('#offlineGoal').value
    }));

    reset();
    feedback.textContent = 'Your demo booking request has been saved in this browser. The form is ready for a new booking. No live reservation was made.';
  });

  const space = new URLSearchParams(location.search).get('space');
  if (space && $('#offlineSpace')) {
    $('#offlineSpace').value = space;
  }

})();