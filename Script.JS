
(() => {

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));


  const nameRegex = /^[A-Za-z ]{3,}$/;                    
  const locationRegex = /^[A-Za-z0-9 ,.'-]{3,}$/;         
  const placeRegex = /^[A-Za-z0-9 ,.'-]{2,}$/;            

  
  const form = $('#bookingForm');
  const placesWrap = $('#placesWrap');
  const addPlaceBtn = $('#addPlace');
  const yearEl = $('#year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  
  addPlaceBtn.addEventListener('click', () => addPlaceRow(''));

  placesWrap.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-place')) {
      e.target.closest('.place-row').remove();
      toggleRemoveButtons();
    }
  });

  function addPlaceRow(value = '') {
    const row = document.createElement('div');
    row.className = 'input-group place-row';
    row.innerHTML = `
      <input type="text" class="form-control place-input" placeholder="e.g., Echo Point" value="${value}">
      <button class="btn btn-outline-secondary remove-place" type="button" aria-label="Remove place">&times;</button>
      <div class="invalid-feedback">Enter a valid place name.</div>
    `;
    placesWrap.appendChild(row);
    toggleRemoveButtons();
  }

  function toggleRemoveButtons() {
    const rows = $$('.place-row', placesWrap);
    rows.forEach((row, idx) => {
      const btn = $('.remove-place', row);
      if (btn) btn.classList.toggle('d-none', rows.length <= 1);
    });
  }


  toggleRemoveButtons();

  
  function processPlaces(...places) {
  
    return places.map(p => p.trim()).filter(p => p.length > 0);
  }

  
  function setValidity(el, ok) {
    if (!el) return;
    el.classList.toggle('is-invalid', !ok);
    el.classList.toggle('is-valid', ok);
  }

  
  function isFutureOrToday(dateIso) {
    if (!dateIso) return false;
    const today = new Date(); today.setHours(0,0,0,0);
    const d = new Date(dateIso);
    d.setHours(0,0,0,0);
    return d.getTime() >= today.getTime();
  }

  
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = $('#travellerName');
    const dateInput = $('#travelDate');
    const pickupInput = $('#pickup');
    const destInput = $('#destination');
    const personsInput = $('#persons');
    const termsInput = $('#terms');

  
    const base = {
      travellerName: nameInput.value.trim(),
      travelDate: dateInput.value,
      pickup: pickupInput.value.trim(),
      destination: destInput.value.trim(),
      persons: personsInput.value.trim()
    };

  
    const { persons, ...rest } = base;

  
    const nameOk = nameRegex.test(rest.travellerName);
    const dateOk = isFutureOrToday(rest.travelDate);
    const pickupOk = locationRegex.test(rest.pickup);
    const destOk = locationRegex.test(rest.destination);
    const personsOk = /^\d+$/.test(persons) && Number(persons) >= 1 && Number(persons) <= 20;
    const termsOk = termsInput.checked;

    setValidity(nameInput, nameOk);
    setValidity(dateInput, dateOk);
    setValidity(pickupInput, pickupOk);
    setValidity(destInput, destOk);
    setValidity(personsInput, personsOk);
    setValidity(termsInput, termsOk);

  
    const placeInputs = $$('.place-input', placesWrap);
    const placesRaw = placeInputs.map(i => i.value);
    const places = processPlaces(...placesRaw);

    
    let allPlacesOk = places.length > 0;
    placeInputs.forEach(input => {
      const ok = placeRegex.test(input.value.trim());
      setValidity(input, ok);
      if (!ok) allPlacesOk = false;
    });

    const formOk = nameOk && dateOk && pickupOk && destOk && personsOk && termsOk && allPlacesOk;

    if (!formOk) {
    
      const firstInvalid = document.querySelector('.is-invalid') || nameInput;
      if (firstInvalid && typeof firstInvalid.focus === 'function') firstInvalid.focus();
      return;
    }

    
    const payload = {
      travellerName: rest.travellerName,
      travelDate: rest.travelDate,
      pickup: rest.pickup,
      destination: rest.destination,
      persons: Number(persons),
      places
    };

    
    sessionStorage.setItem('bookingData', JSON.stringify(payload));
    window.location.href = 'success.html';
  });

})();