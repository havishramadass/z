(function () {
  var STORAGE_KEY = 'dryman';
  var WARNING_THRESHOLD = 7;

  var SAMPLE_DATA = {
    dirtyCount: 5,
    items: [
      { name: 'Daily T-shirts', count: 2 },
      { name: 'Jeans and track pants', count: 1 },
      { name: 'Socks and undergarments', count: 2 }
    ],
    washSlot: 'Wednesday evening',
    dryingBatch: {
      label: 'Overnight terrace batch',
      hours: 14
    }
  };

  var EMPTY_DATA = {
    dirtyCount: 0,
    items: [],
    washSlot: '',
    dryingBatch: null
  };

  function handleResetHook() {
    var params = new URLSearchParams(window.location.search);
    if (params.get('reset') === '1') {
      localStorage.removeItem(STORAGE_KEY);
      history.replaceState(null, '', window.location.pathname);
      return true;
    }
    return false;
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function loadState(wasReset) {
    if (wasReset) {
      var empty = JSON.parse(JSON.stringify(EMPTY_DATA));
      saveState(empty);
      return empty;
    }

    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      var sample = JSON.parse(JSON.stringify(SAMPLE_DATA));
      saveState(sample);
      return sample;
    }

    try {
      return JSON.parse(raw);
    } catch (e) {
      var fallback = JSON.parse(JSON.stringify(SAMPLE_DATA));
      saveState(fallback);
      return fallback;
    }
  }

  function addDirtyClothes(state, itemName, countToAdd) {
    var label = itemName.trim() || 'Clothes item';
    state.dirtyCount += countToAdd;

    var existing = null;
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].name.toLowerCase() === label.toLowerCase()) {
        existing = state.items[i];
        break;
      }
    }

    if (existing) {
      existing.count += countToAdd;
    } else {
      state.items.push({ name: label, count: countToAdd });
    }

    saveState(state);
  }

  function render(state) {
    var countEl = document.getElementById('dirty-count');
    var listEl = document.getElementById('dirty-list');
    var slotEl = document.getElementById('wash-slot');
    var dryingEl = document.getElementById('drying-status');
    var badgeEl = document.getElementById('pile-badge');
    var warningEl = document.getElementById('pile-warning');

    countEl.textContent = String(state.dirtyCount);

    if (state.dirtyCount >= WARNING_THRESHOLD) {
      badgeEl.textContent = 'Pile warning (7+)';
      badgeEl.className = 'badge badge-warn';
      warningEl.hidden = false;
      warningEl.textContent =
        'Pile warning: ' +
        state.dirtyCount +
        ' items is getting too big for one drying spot. Wash on a quiet weekday instead of waiting for the weekend rush.';
    } else {
      badgeEl.textContent = 'Under limit';
      badgeEl.className = 'badge';
      warningEl.hidden = true;
      warningEl.textContent = '';
    }

    listEl.innerHTML = '';
    if (!state.items || state.items.length === 0) {
      var emptyLi = document.createElement('li');
      emptyLi.textContent = 'No dirty clothes logged yet';
      listEl.appendChild(emptyLi);
    } else {
      state.items.forEach(function (item) {
        var li = document.createElement('li');
        var nameSpan = document.createElement('span');
        nameSpan.textContent = item.name;
        var countSpan = document.createElement('strong');
        countSpan.textContent = String(item.count);
        li.appendChild(nameSpan);
        li.appendChild(countSpan);
        listEl.appendChild(li);
      });
    }

    slotEl.textContent = state.washSlot ? state.washSlot : 'None selected';
    var slotSelect = document.getElementById('wash-slot-select');
    if (slotSelect) {
      slotSelect.value = state.washSlot || '';
    }

    if (state.dryingBatch) {
      dryingEl.textContent = state.dryingBatch.hours + ' hours on terrace (' + state.dryingBatch.label + ')';
    } else {
      dryingEl.textContent = 'No active drying batch';
    }
  }

  var wasReset = handleResetHook();
  var state = loadState(wasReset);
  render(state);

  var form = document.getElementById('add-clothes-form');
  var nameInput = document.getElementById('item-name');
  var countInput = document.getElementById('item-count');
  var slotSelect = document.getElementById('wash-slot-select');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var countVal = Number(countInput.value.trim());
    if (!Number.isInteger(countVal) || countVal <= 0) {
      return;
    }
    addDirtyClothes(state, nameInput.value, countVal);
    nameInput.value = '';
    countInput.value = '1';
    render(state);
  });

  slotSelect.addEventListener('change', function () {
    state.washSlot = slotSelect.value;
    saveState(state);
    render(state);
  });
})();
