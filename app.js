(function () {
  var STORAGE_KEY = 'dailio';

  var params = new URLSearchParams(window.location.search);
  if (params.get('reset') === '1') {
    localStorage.removeItem(STORAGE_KEY);
    history.replaceState(null, '', location.pathname);
  }

  var DEFAULT_ITEMS = [
    {
      id: '1',
      name: 'Laptop',
      owner: 'Arun',
      contact: '9876543210',
      location: 'Hostel Block A',
      availability: 'Available',
      pricePerDay: 150
    },
    {
      id: '2',
      name: 'Scientific Calculator',
      owner: 'Priya',
      contact: '9876501234',
      location: 'Library',
      availability: 'Available',
      pricePerDay: 20
    },
    {
      id: '3',
      name: 'Sports Equipment (Badminton Kit)',
      owner: 'Karthik',
      contact: '9123456780',
      location: 'Sports Complex',
      availability: 'Available',
      pricePerDay: 40
    }
  ];

  function loadItems() {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ITEMS));
      return DEFAULT_ITEMS.slice();
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_ITEMS.slice();
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  var selectedItem = null;
  var calcSection = document.getElementById('calculator-section');
  var calcResult = document.getElementById('calc-result');

  function selectItem(item) {
    selectedItem = item;
    document.getElementById('calc-item-name').textContent = item.name;
    document.getElementById('calc-owner').textContent = item.owner;
    document.getElementById('calc-contact').textContent = item.contact;
    document.getElementById('calc-location').textContent = item.location;
    document.getElementById('calc-availability').textContent = item.availability;
    document.getElementById('calc-price').textContent = '₹' + item.pricePerDay + '/day';
    document.getElementById('rental-days').value = '';
    calcResult.hidden = true;
    calcSection.hidden = false;
    calcSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderItems(items) {
    var listEl = document.getElementById('items-list');
    var emptyEl = document.getElementById('empty-message');
    listEl.innerHTML = '';

    if (items.length === 0) {
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;

    items.forEach(function (item) {
      var li = document.createElement('li');
      li.className = 'item-card';

      var badgeClass = item.availability === 'Available' ? 'badge-available' : 'badge-unavailable';

      li.innerHTML =
        '<div class="item-top">' +
          '<span class="item-name"></span>' +
          '<span class="item-price"></span>' +
        '</div>' +
        '<div class="item-meta">' +
          '<span class="item-owner"></span>' +
          '<span class="item-location"></span>' +
        '</div>' +
        '<div class="item-actions">' +
          '<span class="badge ' + badgeClass + '"></span>' +
          '<button type="button" class="btn btn-secondary select-btn">Select</button>' +
        '</div>';

      li.querySelector('.item-name').textContent = item.name;
      li.querySelector('.item-price').textContent = '₹' + item.pricePerDay + '/day';
      li.querySelector('.item-owner').textContent = 'Owner: ' + item.owner + ' (' + item.contact + ')';
      li.querySelector('.item-location').textContent = 'Location: ' + item.location;
      li.querySelector('.badge').textContent = item.availability;
      li.querySelector('.select-btn').addEventListener('click', function () {
        selectItem(item);
      });

      listEl.appendChild(li);
    });
  }

  var allItems = loadItems();
  renderItems(allItems);

  var searchForm = document.getElementById('search-form');
  var searchInput = document.getElementById('search-query');
  var clearSearchBtn = document.getElementById('clear-search-btn');

  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var query = searchInput.value.trim().toLowerCase();
    if (!query) {
      renderItems(allItems);
      return;
    }
    var filtered = allItems.filter(function (item) {
      return (
        item.name.toLowerCase().indexOf(query) !== -1 ||
        item.location.toLowerCase().indexOf(query) !== -1
      );
    });
    renderItems(filtered);
  });

  clearSearchBtn.addEventListener('click', function () {
    searchInput.value = '';
    renderItems(allItems);
  });

  var addForm = document.getElementById('add-form');
  var addError = document.getElementById('add-error');

  function isValidPositiveNumber(raw) {
    if (!raw) return false;
    return /^\d+(\.\d+)?$/.test(raw);
  }

  addForm.addEventListener('submit', function (e) {
    e.preventDefault();
    addError.hidden = true;

    var name = document.getElementById('item-name').value.trim();
    if (!name) {
      addError.textContent = 'Item name is required.';
      addError.hidden = false;
      return;
    }

    var priceRaw = document.getElementById('item-price').value.trim();
    if (!isValidPositiveNumber(priceRaw)) {
      addError.textContent = 'Please enter a valid number.';
      addError.hidden = false;
      return;
    }

    var price = Number(priceRaw);
    if (price <= 0) {
      addError.textContent = 'Rental price must be greater than zero.';
      addError.hidden = false;
      return;
    }

    var owner = document.getElementById('owner-name').value.trim() || 'Unknown';
    var contact = document.getElementById('owner-contact').value.trim() || 'Not given';
    var location = document.getElementById('item-location').value.trim() || 'Not given';
    var availability = document.getElementById('item-availability').value;

    var newItem = {
      id: String(Date.now()),
      name: name,
      owner: owner,
      contact: contact,
      location: location,
      availability: availability,
      pricePerDay: price
    };

    allItems.unshift(newItem);
    saveItems(allItems);
    renderItems(allItems);
    addForm.reset();
  });

  var calcForm = document.getElementById('calc-form');
  var calcError = document.getElementById('calc-error');

  calcForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!selectedItem) return;
    calcError.hidden = true;
    calcResult.hidden = true;

    var daysRaw = document.getElementById('rental-days').value.trim();
    if (!isValidPositiveNumber(daysRaw)) {
      calcError.textContent = 'Please enter a valid number.';
      calcError.hidden = false;
      return;
    }

    var days = Number(daysRaw);
    if (days <= 0) {
      calcError.textContent = 'Rental duration must be at least 1 day.';
      calcError.hidden = false;
      return;
    }

    var total = days * selectedItem.pricePerDay;
    document.getElementById('result-days').textContent = days + (days === 1 ? ' day' : ' days');
    document.getElementById('result-total').textContent = '₹' + total;
    calcResult.hidden = false;
  });
})();
