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
      return DEFAULT_ITEMS;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return DEFAULT_ITEMS;
    }
  }

  function renderItems(items) {
    var listEl = document.getElementById('items-list');
    listEl.innerHTML = '';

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
        '<span class="badge ' + badgeClass + '"></span>';

      li.querySelector('.item-name').textContent = item.name;
      li.querySelector('.item-price').textContent = '₹' + item.pricePerDay + '/day';
      li.querySelector('.item-owner').textContent = 'Owner: ' + item.owner + ' (' + item.contact + ')';
      li.querySelector('.item-location').textContent = 'Location: ' + item.location;
      li.querySelector('.badge').textContent = item.availability;

      listEl.appendChild(li);
    });
  }

  var items = loadItems();
  renderItems(items);
})();
