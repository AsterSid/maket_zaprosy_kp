// Данные с обновлённого макета
const initialRequests = [
  {
    id: "341",
    title: "Установка автоматической переездной сигнализации с автоматическими шлагбаумами на необслуживаемом дежурным работником железнодорожном переезде 1511 км Каргала - Оренбург",
    section: "Энергетика",
    initiator: "ГТСС",
    projectNumber: "02.0600",
    objectCode: "001.2025.10038602",
    positions: 2,
    date: "18/11/2026 - 15:03:21",
    timestamp: 1795010601,
    status: "new",
    tab: "received"
  },
  {
    id: "340",
    title: "Реконструкция устройств микропроцессорной централизации стрелок и сигналов (МПЦ-ЭЛ) на станции Сортировочная-Московская Октябрьской железной дороги",
    section: "СЦБ и автоматика",
    initiator: "Ленгипротранс",
    projectNumber: "04.1128",
    objectCode: "001.2025.10041915",
    positions: 5,
    date: "17/11/2026 - 12:15:10",
    timestamp: 1794914110,
    status: "omnt",
    tab: "received"
  },
  {
    id: "339",
    title: "Модернизация контактной сети переменного тока 25 кВ с заменой несущего троса и консолей на перегоне Батайск - Ростов-Товарный Северо-Кавказской ж.д.",
    section: "Контактная сеть",
    initiator: "Трансэлектропроект",
    projectNumber: "01.0894",
    objectCode: "001.2025.10039420",
    positions: 4,
    date: "15/11/2026 - 10:42:05",
    timestamp: 1794728525,
    status: "done",
    tab: "received"
  },
  {
    id: "338",
    title: "Строительство волоконно-оптической линии связи (ВОЛС) и оборудования цифровой технологической радиосвязи стандарта DMR на участке Тайшет - Лена",
    section: "Связь и телемеханика",
    initiator: "Росжелдорпроект",
    projectNumber: "07.0315",
    objectCode: "001.2025.10037188",
    positions: 3,
    date: "12/11/2026 - 14:18:49",
    timestamp: 1794489529,
    status: "new",
    tab: "received"
  }
];


let requests = [...initialRequests];
let currentTab = "received";
let currentStatus = null; // null = фильтр не выбран (показываются все)
let searchQuery = "";
let sortType = "default";
let currentPage = 1;

const cardsListEl = document.getElementById("cardsList");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

// Отрисовка карточек
function renderCards() {
  // Обновляем счётчик для папки "Полученные"
  const receivedCountEl = document.getElementById("receivedCount");
  if (receivedCountEl) {
    const receivedTotal = requests.filter(function(item) {
      return item.tab === "received";
    }).length;
    receivedCountEl.textContent = receivedTotal;
  }

  let filtered = requests.filter(function(item) {
    const matchesTab = item.tab === currentTab;
    const matchesStatus = !currentStatus || item.status === currentStatus;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.projectNumber.toLowerCase().includes(query) ||
      item.objectCode.toLowerCase().includes(query) ||
      item.id.toLowerCase().includes(query);

    return matchesTab && matchesStatus && matchesSearch;
  });

  if (sortType === "date-desc") {
    filtered.sort(function(a, b) { return b.timestamp - a.timestamp; });
  } else if (sortType === "date-asc") {
    filtered.sort(function(a, b) { return a.timestamp - b.timestamp; });
  } else if (sortType === "positions") {
    filtered.sort(function(a, b) { return b.positions - a.positions; });
  }

  if (filtered.length === 0) {
    cardsListEl.innerHTML = '<div style="padding: 32px; text-align: center; color: #888;">Запросы не найдены</div>';
    return;
  }

  cardsListEl.innerHTML = filtered.map(function(item) {
    const sentClass = item.tab === "sent" ? "is-sent" : "";
    const mailTitle = item.tab === "sent" ? "Отправлено" : "Отправить запрос";

    return (
      '<div class="rfq-card" onclick="openDetails(\'' + item.id + '\')">' +
        '<!-- Двойная стрелка и декоративный конверт -->' +
        '<div class="card-mail-icon ' + sentClass + '">' +
          '<svg class="chevrons" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
            '<polyline points="13 17 18 12 13 7"></polyline>' +
            '<polyline points="6 17 11 12 6 7"></polyline>' +
          '</svg>' +
          '<svg class="mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<rect x="2" y="4" width="20" height="16" rx="2"></rect>' +
            '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>' +
          '</svg>' +
        '</div>' +

        '<!-- Название проекта -->' +
        '<div class="card-info">' +
          '<div class="card-project-title">' + item.title + '</div>' +
          '<div class="card-subinfo">' +
            '<div>Раздел проекта: ' + item.section + '</div>' +
            '<div>Предприятие инициатор: ' + item.initiator + '</div>' +
          '</div>' +
        '</div>' +

        '<!-- Шифр и код -->' +
        '<div class="card-project-codes">' +
          '<span class="code-label">Шифр объекта</span>' +
          '<span class="code-value">' + item.projectNumber + '</span>' +
          '<span class="code-label">Код в СПиУИ</span>' +
          '<span class="code-value">' + item.objectCode + '</span>' +
        '</div>' +

        '<!-- Кликабельный серый конверт и иконка документа с часами -->' +
        '<div class="card-badges-row">' +
          '<button type="button" class="send-badge-btn ' + sentClass + '" onclick="sendRequest(event, \'' + item.id + '\')" title="' + mailTitle + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<rect x="2" y="4" width="20" height="16" rx="2"></rect>' +
              '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>' +
            '</svg>' +
          '</button>' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<title>История изменений</title>' +
            '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
            '<polyline points="14 2 14 8 20 8"></polyline>' +
            '<circle cx="12" cy="14" r="3"></circle>' +
            '<polyline points="12 12.5 12 14 13 14.5"></polyline>' +
          '</svg>' +
        '</div>' +

        '<!-- Позиции, номер, дата -->' +
        '<div class="card-meta">' +
          '<span class="meta-label">Позиций</span>' +
          '<span class="meta-value">' + item.positions + '</span>' +
          '<span class="meta-label">Номер</span>' +
          '<span class="meta-value">' + item.id + '</span>' +
          '<span class="meta-label">Дата</span>' +
          '<span class="meta-value">' + item.date + '</span>' +
        '</div>' +

        '<!-- Статус (молния) и крестик удаления -->' +
        '<div class="card-actions">' +
          '<span class="action-status-icon" title="Новый запрос">' +
            '<svg viewBox="0 0 24 24" fill="currentColor">' +
              '<path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"/>' +
            '</svg>' +
          '</span>' +
          '<button class="delete-card-btn" title="Удалить" onclick="deleteRequest(event, \'' + item.id + '\')">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<line x1="18" y1="6" x2="6" y2="18"></line>' +
              '<line x1="6" y1="6" x2="18" y2="18"></line>' +
            '</svg>' +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }).join("");
}

// Перемещение заявки во вкладку "Отправленные" при клике на конверт
function sendRequest(event, id) {
  event.stopPropagation();
  const item = requests.find(function(req) { return req.id === id; });
  if (item && item.tab !== "sent") {
    item.tab = "sent";
    renderCards();
  }
}



// Переход на вторую страницу с передачей ID
function openDetails(id) {
  window.location.href = `details.html?id=${encodeURIComponent(id)}`;
}

// Удаление карточки
function deleteRequest(event, id) {
  event.stopPropagation();
  requests = requests.filter(item => item.id !== id);
  renderCards();
}

// Вкладки
// Переключение вкладок и обновление пагинации
document.querySelectorAll(".tab-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".tab-btn").forEach(function(b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    currentTab = btn.dataset.tab;
    currentPage = 1;

    updateListPagination();
    renderCards();
  });
});

// Отрисовка пагинации в зависимости от активной вкладки
function updateListPagination() {
  const paginationEl = document.getElementById("pagination");
  if (!paginationEl) return;

  const prevArrow =
    '<button class="page-arrow" data-action="prev" title="Назад">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<polyline points="15 18 9 12 15 6"></polyline>' +
      '</svg>' +
    '</button>';

  const nextArrow =
    '<button class="page-arrow" data-action="next" title="Вперёд">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<polyline points="9 18 15 12 9 6"></polyline>' +
      '</svg>' +
    '</button>';

  if (currentTab === "received") {
    paginationEl.innerHTML =
      prevArrow +
      '<button class="page-num active" data-page="1">1</button>' +
      '<button class="page-num" data-page="2">2</button>' +
      '<button class="page-num" data-page="3">3</button>' +
      '<button class="page-num" data-page="4">4</button>' +
      '<button class="page-num" data-page="5">5</button>' +
      '<span class="page-dots">...</span>' +
      '<button class="page-num" data-page="10">10</button>' +
      nextArrow;
  } else {
    paginationEl.innerHTML =
      prevArrow +
      '<button class="page-num active" data-page="1">1</button>' +
      nextArrow;
  }
}


// Фильтры статусов (повторный клик по активному фильтру сбрасывает его)
document.querySelectorAll(".status-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const selectedStatus = chip.dataset.status;
    if (currentStatus === selectedStatus) {
      chip.classList.remove("active");
      currentStatus = null;
    } else {
      document.querySelectorAll(".status-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      currentStatus = selectedStatus;
    }
    renderCards();
  });
});

// Переключатель АФ1 / АФ2
document.querySelectorAll(".role-badge").forEach(badge => {
  badge.addEventListener("click", () => {
    document.querySelectorAll(".role-badge").forEach(b => b.classList.remove("active"));
    badge.classList.add("active");
  });
});

// Пагинация
document.querySelectorAll(".page-num").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".page-num").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentPage = Number(btn.dataset.page);
  });
});

// Поиск и сортировка
searchInput.addEventListener("input", e => {
  searchQuery = e.target.value;
  renderCards();
});

sortSelect.addEventListener("change", e => {
  sortType = e.target.value;
  renderCards();
});

// Инициализация
renderCards();



// Позиции оборудования для экрана детализации
const requestPositionsData = {
  "341": [
    {
      mark: "КТПОЛ-4/6-0,23-УХЛ1",
      description: "Комплектная трансформаторная подстанция с однофазным трансформатором ОЛ-4/6 с мощностью 4кВА, с первичным напряжением 6 кВ с вторичным напряжением 0,23 кВ, климатическое исполнение УХЛ1, ПКБ-10УХЛ1 (0,5А)-2 шт., ОПНп-6/7,2/1 УХЛ1 - 2шт., с блоком контроля и управления БКУ. Монтаж подстанции на стойку С 1,85/10,1 . (без разъединителя и привода, без учета электроэнергии, без РУНН)",
      manufacturer: 'ООО НПП "ЭЛЕКТРОМАШ"',
      qty: 1,
      unit: "шт.",
      specCode: "02.0600-ЭС1.ОЛ3",
      saved: false
    },
    {
      mark: "ЩУР-1-20-М652-66-АБ",
      description: "Щит силовой",
      manufacturer: 'ООО НПП "ЭЛЕКТРОМАШ"',
      qty: 1,
      unit: "шт.",
      specCode: "02.0600-ЭС1.ОЛ2",
      saved: false
    }
  ],
  "340": [
    {
      mark: "ШМ-МПЦ-ЭЛ-24",
      description: "Шкаф микропроцессорной централизации постовой с резервированным комплектом управляющих вычислителей",
      manufacturer: 'АО "ЭЛТЕЗА"',
      qty: 3,
      unit: "шт.",
      specCode: "04.1128-ЭС1.ОЛ201",
      saved: false
    },
    {
      mark: "СП-6М",
      description: "Электропривод стрелочный с внутренним замыканием и бесконтактным автопереключателем",
      manufacturer: 'АО "ЭЛТЕЗА"',
      qty: 2,
      unit: "шт.",
      specCode: "04.1128-ЭС1.ОЛ204",
      saved: false
    }
  ],
  "339": [
    {
      mark: "МФ-100",
      description: "Провод контактный медный фасонный сечением 100 мм²",
      manufacturer: 'АО "Росскат"',
      qty: 1200,
      unit: "м",
      specCode: "01.0894-КС.12",
      saved: false
    }
  ],
  "338": [
    {
      mark: "ОКГТ-Ц-24У",
      description: "Кабель оптический грозозащитный с центральным оптическим модулем (24 волокна)",
      manufacturer: 'ООО "Инкаб"',
      qty: 4500,
      unit: "м",
      specCode: "07.0315-СС.08",
      saved: false
    }
  ]
};

let currentDetailId = null;
let detailSearchQuery = "";

// Открытие экрана детализации при клике на строку
function openDetails(id) {
  currentDetailId = id;
  detailSearchQuery = "";
  const detailSearchEl = document.getElementById("detailSearchInput");
  if (detailSearchEl) detailSearchEl.value = "";

  // Переключаем видимость экранов
  document.getElementById("listView").style.display = "none";
  document.getElementById("detailView").style.display = "block";
  document.getElementById("detailTitle").textContent = `Запрос № ${id}`;

  // Обновляем хлебные крошки (добавляем уровень)
  const breadcrumbsEl = document.getElementById("breadcrumbs");
  breadcrumbsEl.innerHTML = `
    <a href="#" class="breadcrumb-link" onclick="showListView(event)">Главное меню</a>
    <svg class="breadcrumb-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
    <a href="#" class="breadcrumb-link" onclick="showListView(event)">Запросы на коммерческие предложения</a>
    <svg class="breadcrumb-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
    <span class="breadcrumb-current">Запрос № ${id}</span>
  `;

  renderPositions();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Возврат к списку запросов по клику на хлебные крошки
function showListView(event) {
  if (event) event.preventDefault();
  currentDetailId = null;

  document.getElementById("detailView").style.display = "none";
  document.getElementById("listView").style.display = "block";

  const breadcrumbsEl = document.getElementById("breadcrumbs");
  breadcrumbsEl.innerHTML = `
    <a href="#" class="breadcrumb-link" onclick="showListView(event)">Главное меню</a>
    <svg class="breadcrumb-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
    <span class="breadcrumb-current">Запросы на коммерческие предложения</span>
  `;

  renderCards();
}

// Отрисовка списка позиций внутри заявки
function renderPositions() {
  const positionsListEl = document.getElementById("positionsList");
  const positions = requestPositionsData[currentDetailId] || [];

  const query = detailSearchQuery.toLowerCase();
  const filtered = positions.filter(pos =>
    pos.mark.toLowerCase().includes(query) ||
    pos.description.toLowerCase().includes(query) ||
    pos.manufacturer.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    positionsListEl.innerHTML = `<div style="padding: 32px; text-align: center; color: #888;">Позиции не найдены</div>`;
    return;
  }

  positionsListEl.innerHTML = filtered.map((pos, idx) => `
    <div class="position-row">
      <div class="pos-main">
        <div class="pos-mark-row">
          <span class="pos-mark-label">Обозначение</span>
          <span class="pos-mark-value">${pos.mark}</span>
        </div>
        <div class="pos-description">${pos.description}</div>
      </div>

      <div class="pos-manufacturer">
        <span class="pos-man-label">Изготовитель</span>
        <span class="pos-man-value">${pos.manufacturer}</span>
      </div>

      <div class="pos-qty-grid">
        <span class="pos-qty-label">Количество</span>
        <span class="pos-qty-value">${pos.qty}</span>
        <span class="pos-qty-label">Ед.изм.</span>
        <span class="pos-qty-value">${pos.unit}</span>
      </div>

      <div class="pos-code">${pos.specCode}</div>

      <button class="pos-bookmark-btn ${pos.saved ? 'saved' : ''}" onclick="togglePositionBookmark(${idx})" title="В закладки">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
      </button>
    </div>
  `).join("");
}

// Добавление/снятие закладки у позиции
function togglePositionBookmark(index) {
  const positions = requestPositionsData[currentDetailId];
  if (positions && positions[index]) {
    positions[index].saved = !positions[index].saved;
    renderPositions();
  }
}

// Поиск на экране детализации
const detailSearchInput = document.getElementById("detailSearchInput");
if (detailSearchInput) {
  detailSearchInput.addEventListener("input", e => {
    detailSearchQuery = e.target.value;
    renderPositions();
  });
}

// Переключатель вида Список / Плитка
document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".view-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const positionsListEl = document.getElementById("positionsList");
    if (btn.dataset.view === "grid") {
      positionsListEl.classList.add("grid-mode");
    } else {
      positionsListEl.classList.remove("grid-mode");
    }
  });
});
