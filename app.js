(function () {
  var STORAGE_KEY = 'dryman';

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

  function loadState(wasReset) {
    if (wasReset) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(EMPTY_DATA));
      return JSON.parse(JSON.stringify(EMPTY_DATA));
    }

    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DATA));
      return JSON.parse(JSON.stringify(SAMPLE_DATA));
    }

    try {
      return JSON.parse(raw);
    } catch (e) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_DATA));
      return JSON.parse(JSON.stringify(SAMPLE_DATA));
    }
  }

  function render(state) {
    var countEl = document.getElementById('dirty-count');
    var listEl = document.getElementById('dirty-list');
    var slotEl = document.getElementById('wash-slot');
    var dryingEl = document.getElementById('drying-status');
    var badgeEl = document.getElementById('pile-badge');

    countEl.textContent = String(state.dirtyCount);

    if (state.dirtyCount >= 7) {
      badgeEl.textContent = 'Pile warning (7+)';
    } else {
      badgeEl.textContent = 'Under limit';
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

    if (state.dryingBatch) {
      dryingEl.textContent = state.dryingBatch.hours + ' hours on terrace (' + state.dryingBatch.label + ')';
    } else {
      dryingEl.textContent = 'No active drying batch';
    }
  }

  var wasReset = handleResetHook();
  var state = loadState(wasReset);
  render(state);
})();
