// Данные с обновлённого макета
const initialRequests = [
    {
    id: "341",
    title: "Установка автоматической переездной сигнализации с автоматическими шлагбаумами на необслуживаемом дежурным работником железнодорожном переезде 1511 км Каргала – Оренбург",
    section: "Энергетика",
    initiator: "ГТСС",
    projectNumber: "02.0600",
    objectCode: "001.2025.10038602",
    positions: 2,
    date: "18/11/2026 - 15:03:21",
    timestamp: 1795010601,
    status: "omnt",
    tab: "sent",
    files: ["Запрос на ТКП №341.docx", "Заявка на №341.xlsx"]
  },
  {
    id: "342",
    title: "Удлинение путей на железнодорожной станции Дипкун",
    section: "Энергетика",
    initiator: "ГТСС",
    projectNumber: "12.1000",
    objectCode: "001.2025.10040536",
    positions: 2,
    date: "18/11/2026 - 15:03:21",
    timestamp: 1795010601,
    status: "omnt",
    tab: "sent",
    files: ["Запрос на ТКП №342.docx", "Заявка на №342.xlsx"]
  },
  {
    id: "343",
    title: "Реконструкция устройств связи на станции Юша, 20 путь 2 этап – организация поездной радиосвязи, станционной радиосвязи на участке Юша – Татлы – Пихта –Пихта-Товарная",
    section: "Энергетика",
    initiator: "ГТСС",
    projectNumber: "02.0656(1)",
    objectCode: "001.2026.10000018",
    positions: 5,
    date: "17/11/2026 - 12:15:10",
    timestamp: 1794914110,
    status: "omnt",
    tab: "received",
    files: ["Запрос на ТКП №343.docx", "Заявка на №343.xlsx"]
  },
  {
    id: "344",
    title: "Второй главный путь на перегоне Мукунга - Солони Дальневосточной железной дороги",
    section: "Энергетика",
    initiator: "ГТСС",
    projectNumber: "1903/Х-СЦБ4.04",
    objectCode: "001.2022.10002778",
    positions: 2,
    date: "15/11/2026 - 10:42:05",
    timestamp: 1794728525,
    status: "done",
    tab: "received",
    files: ["Запрос на ТКП №344.docx", "Заявка на №344.xlsx"]
  },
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
    tab: "custom",
    circleCount: 2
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
    status: "new",
    tab: "custom",
    circleCount: 4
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
        // Упрощённая карточка для вкладки "Сообщения" (кружок с числом слева, без ссылок и иконок)
    if (item.tab === "custom") {
      return (
        '<div class="rfq-card omnt-custom-card" onclick="openJivoChat(\'' + item.id + '\')">' +
          '<div class="custom-count-circle">' + (item.circleCount || 0) + '</div>' +

          '<div class="card-info">' +
            '<div class="card-project-title">' + item.title + '</div>' +
            '<div class="card-subinfo">' +
              '<div>Раздел проекта: ' + item.section + '</div>' +
              '<div>Предприятие инициатор: ' + item.initiator + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="card-project-codes">' +
            '<span class="code-label">Шифр объекта</span>' +
            '<span class="code-value">' + item.projectNumber + '</span>' +
            '<span class="code-label">Код в СПиУИ</span>' +
            '<span class="code-value">' + item.objectCode + '</span>' +
          '</div>' +

          '<div class="card-meta">' +
            '<span class="meta-label">Позиций</span>' +
            '<span class="meta-value">' + item.positions + '</span>' +
            '<span class="meta-label">Номер</span>' +
            '<span class="meta-value">' + item.id + '</span>' +
            '<span class="meta-label">Дата</span>' +
            '<span class="meta-value">' + item.date + '</span>' +
          '</div>' +
        '</div>'
      );
    }

    const sentClass = item.tab === "sent" ? "is-sent" : "";
    const mailTitle = item.tab === "sent" ? "Отправлено" : "Отправить запрос";
    const isOmnt = item.status === "omnt";

    const cardClass = isOmnt ? "rfq-card card-status-omnt" : "rfq-card";

    // Текстовые ссылки на файлы под "Код в СПиУИ"
    const filesArray = item.files || ["111.xlsx", "222.docx"];
    const filesListHTML =
      '<div class="card-files-under-code" onclick="event.stopPropagation()">' +
        filesArray.map(function(fileName) {
          return '<a href="#" onclick="openFilePreview(event, \'' + item.id + '\', \'' + fileName + '\')" class="card-file-link" title="Открыть предпросмотр: ' + fileName + '">' + fileName + '</a>';
        }).join("") +
      '</div>';


    // Средняя зона с иконками (для "От ОМНТ" только документ с часами, для остальных — конверт + документ)
    const middleBadgesHTML = isOmnt
      ? '<div class="card-badges-row">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<title>История изменений</title>' +
            '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
            '<polyline points="14 2 14 8 20 8"></polyline>' +
            '<circle cx="12" cy="14" r="3"></circle>' +
            '<polyline points="12 12.5 12 14 13 14.5"></polyline>' +
          '</svg>' +
        '</div>'
      : '<div class="card-badges-row">' +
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
        '</div>';



    // Правая зона статуса: жёлто-оранжевая стрелка для "От ОМНТ" или тёмная молния для "Новые"
    const statusIconHTML = isOmnt
      ? '<span class="action-status-icon status-omnt-arrow" title="От ОМНТ">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
            '<line x1="5" y1="12" x2="19" y2="12"></line>' +
            '<polyline points="12 5 19 12 12 19"></polyline>' +
          '</svg>' +
        '</span>'
      : '<span class="action-status-icon" title="Новый запрос">' +
          '<svg viewBox="0 0 24 24" fill="currentColor">' +
            '<path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"/>' +
          '</svg>' +
        '</span>';

    return (
      '<div class="' + cardClass + '" onclick="openDetails(\'' + item.id + '\')">' +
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
          filesListHTML +
        '</div>' +


        middleBadgesHTML +

        '<!-- Позиции, номер, дата -->' +
        '<div class="card-meta">' +
          '<span class="meta-label">Позиций</span>' +
          '<span class="meta-value">' + item.positions + '</span>' +
          '<span class="meta-label">Номер</span>' +
          '<span class="meta-value">' + item.id + '</span>' +
          '<span class="meta-label">Дата</span>' +
          '<span class="meta-value">' + item.date + '</span>' +
        '</div>' +

        '<!-- Статус и крестик удаления -->' +
        '<div class="card-actions">' +
          statusIconHTML +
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
      mark: "ЩУР-1",
      description: "Щит силовой",
      manufacturer: 'АБИЭЛТ, г. Москва',
      unit: "шт.",
      specCode: "02.0600-ЭС1.ОЛ3",
      saved: false
    },
    {
      mark: "КТПОЛ",
      description: "Комплектная трансформаторная подстанция",
      manufacturer: 'ООО НПП "ЭЛЕКТРОМАШ"',
      unit: "шт.",
      specCode: "02.0600-ЭС1.ОЛ2",
      saved: false
    },
    {
      mark: "КТПОЛ",
      description: "Комплектная трансформаторная подстанция",
      manufacturer: 'ООО НПП "ЭЛЕКТРОМАШ"',
      unit: "шт.",
      specCode: "02.0600-ЭС1.ОЛ1",
      saved: false
    }
  ],  
    "342": [
    {
      mark: "ЩУР-1-20-М652-66-АБ",
      description: "Щит силовой",
      manufacturer: 'ООО НПП "ЭЛЕКТРОМАШ"',
      qty: 1,
      unit: "шт.",
      specCode: "02.0600-ЭС1.ОЛ3",
      pdfFile: "02.0600-ES1.OL3.pdf"
    },
    {
      mark: "КТПОЛ-4/6-0,23-УХЛ1",
      description: "Комплектная трансформаторная подстанция с однофазным трансформатором ОЛ-4/6 с мощностью 4кВА, с первичным напряжением 6 кВ с вторичным напряжением 0,23 кВ, климатическое исполнение УХЛ1, ПКБ-10УХЛ1 (0,5А)-2 шт., ОПНп-6/7,2/1 УХЛ1 - 2шт., с блоком контроля и управления БКУ. Монтаж подстанции на стойку С 1,85/10,1 . (без разъединителя и привода, без учета электроэнергии, без РУНН)",
      manufacturer: 'ООО НПП "ЭЛЕКТРОМАШ"',
      qty: 1,
      unit: "шт.",
      specCode: "02.0600-ЭС1.ОЛ2",
      pdfFile: "02.0600-ES1.OL2.pdf"
    }
  ],
  "343": [
    {
      mark: "СТП-10/27,5/0,23 УХЛ1",
      description: "Подстанция столбовая трансформаторная",
      manufacturer: 'Энерго-Импульс+, Хабаровск',
      unit: "шт.",
      specCode: "-",
      saved: false
    },
    {
      mark: "РГ-1б-35II/1000-20 УХЛ1",
      description: "Разъединитель серии РГ, на ном.напряжение 35 кВ, ном.ток 1000А, однополюсный, с м/к, с полимерной изоляцией",
      manufacturer: 'ЗЭТО, Великие Луки',
      qty: 2,
      unit: "шт.",
      specCode: "-",
      saved: false
    },
    {
      mark: "ПРГ-00-5 УХЛ1",
      description: "Электропривод стрелочный с внутренним замыканием и бесконтактным автопереключателем",
      manufacturer: 'ЗЭТО, Великие Луки',
      qty: 2,
      unit: "шт.",
      specCode: "-",
      saved: false
    },
    {
      mark: "OptiDin BM63-1В50 УХЛ3",
      description: "Модульный автоматический 1 полюсный выключатель",
      manufacturer: 'КЭАЗ , г. Курск',
      qty: 2,
      unit: "шт.",
      specCode: "-",
      saved: false
    },
    {
      mark: "OptiDin BM63-3С40-УХЛ3",
      description: "Модульный автоматический 3 полюсный выключатель",
      manufacturer: 'КЭАЗ , г. Курск',
      qty: 2,
      unit: "шт.",
      specCode: "-",
      saved: false
    }
  ],
  "344": [
    {
      mark: "ABB S2C-H11L",
      description: "Вспомогательный контактный комплект 1Н3+1НО S2C-Н11L (Контакт дополнительный для S200 (1НО+1НЗ, монтаж слева) 2CDS200936R0001",
      manufacturer: 'ABB (АББ), Швеция/Швейцария',
      qty: 1,
      unit: "шт",
      specCode: "-",
      saved: false
    },
    {
      mark: "ABB S201-C3",
      description: "Выключатель модульный автоматический серии S200 с характеристикой срабатывания С, ном. ток 3 А 2CDS251001R0034",
      manufacturer: 'ABB (АББ), Швеция/Швейцария',
      qty: 2,
      unit: "шт.",
      specCode: "-",
      saved: false
    }
  ]
};


// Заменяемое оборудование для заявки 343 (вкладка "Заменяемое оборудование")
const adminReplacedData = {
  "343": [
    {
      mark: "СТП-10/27,5/0,23-2УХЛ1",
      description: "Подстанция столбовая трансформаторная, без ВЧЗ, с разъединителем однополюсным с одним заземляющим ножом РДЗ1-35/1000УХЛ1, ручным приводом ПР-09УХЛ1, установка на двух стойках С1,85, с трансформатором ОСГЗ-10/27,5/0,23УХЛ1, без РУНН., покрытие - цинк.",
      manufacturer: "—",
      qty: 1,
      unit: "шт",
      specCode: "-",
      saved: false
    },
    {
      mark: "РГП.1б-35/1000-20УХЛ1",
      description: "Разъединитель однополюсный с приводами ручными ПРГ-00-5УХЛ1, ПРГ-01-5УХЛ1, без М/К",
      manufacturer: "—",
      qty: 1,
      unit: "шт",
      specCode: "-",
      saved: false
    },
    {
      mark: "OptiDin BM63-1В50-УХЛ3 (260496)",
      description: "Выключатель автоматический модульный",
      manufacturer: "—",
      qty: 1,
      unit: "шт",
      specCode: "-",
      saved: false
    },
    {
      mark: "OptiDin BM63-3С40-УХЛ3 (260798)",
      description: "Выключатель автоматический модульный",
      manufacturer: "—",
      qty: 1,
      unit: "шт",
      specCode: "-",
      saved: false
    }
  ]
};


// Поставщики для заявки 343 (вкладка "Поставщики")
const adminSuppliersData = {
  "343": [
    {
      name: "АМС Партнер",
      inn: "6164074370",
      kpp: "616401001",
      address: "344002, г.Ростов на Дону\nул. Социалистическая, 67",
      contacts: "Перетертова Анна\nams.buch2@mail.ru"
    },
    {
      name: "АТОМ ГК",
      inn: "2721192398",
      kpp: "784201001",
      address: "г. Санкт-Петербург,\nНевский проспект, 147",
      contacts: "Джумутия Анна spb@gkatom.com,"
    },
    {
      name: "БЛИСС-Инжиниринг",
      inn: "6312184354",
      kpp: "631201001",
      address: "443031, г. Самара, ул.\nДемократическая д. 53А,\nофис 302",
      contacts: "Игорь Клюев\niklyuev@bliss-gr.info"
    },
    {
      name: "ВЭМЗ",
      inn: "5005000035",
      kpp: "500501001",
      address: "140200, Московская обл.,\nг. Воскресенск,\nул. Победы, д. 2",
      contacts: "Круглова Лариса Анатольевна\nlaremz@mail.ru"
    },
    {
      name: "Джей Джи",
      inn: "7708284017",
      kpp: "771401001",
      address: "125319, г. Москва,\nБольшой Коптевский пр-д,\nд.10, к.2",
      contacts: "otdel-prodazh@jg-group.ru"
    },
    {
      name: "ЖДК СПб",
      inn: "7838070168",
      kpp: "910201001",
      address: "295047, Республика Крым,\nг. Симферополь,\nул. Глухова, д. 34, лит. А,\nэтаж 3, офис 8",
      contacts: "Усов Алексей Александрович\nmail@zhdk.spb.ru"
    },
    {
      name: "СЭЩ",
      inn: "6313009980",
      kpp: "631050001",
      address: "443048, Россия, г. Самара,\nпос. Красная Глинка,\nкорпус заводоуправления\nОАО \"Электрощит\"",
      contacts: "Костьянов Сергей\nSergey.Kostyanov@electroshield.ru\nШилдаев Александр\nAlex.Shildaev@electroshield.ru"
    },
    {
      name: "ЭЛЕКТРОЦЕНТР",
      inn: "5018194187",
      kpp: "501801001",
      address: "105264, г. Москва, ул.\nВерхняя Первомайская,\nд. 49, корп.1, этаж 4,\nпомещение 1, комната 15а",
      contacts: "Куликов Алексей\naleksei-zeto@yandex.ru"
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

  const req = requests.find(function(r) { return r.id === id; });
  const tabsEl = document.getElementById("adminDetailTabs");
  currentAdminDetailTab = "requested";

  if (tabsEl) {
    if (req && req.status === "omnt") {
      tabsEl.style.display = "flex";
      updateAdminDetailTabUI();
    } else {
      tabsEl.style.display = "none";
    }
  }

  renderPositions(); // <-- вот перед этой строчкой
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

// Пересчёт счётчиков на вкладках детализации у Администратора
function updateAdminDetailCounters() {
  const reqEl = document.getElementById("adminReqCount");
  const repEl = document.getElementById("adminRepCount");
  const supEl = document.getElementById("adminSupCount");

  if (reqEl) reqEl.textContent = (requestPositionsData[currentDetailId] || []).length;
  if (repEl) repEl.textContent = (adminReplacedData[currentDetailId] || []).length;
  if (supEl) supEl.textContent = (adminSuppliersData[currentDetailId] || []).length;
}

// Отрисовка списка позиций внутри заявки
function renderPositions() {
  const positionsListEl = document.getElementById("positionsList");
  if (!positionsListEl) return;

  updateAdminDetailCounters();
  const query = detailSearchQuery.toLowerCase();

  // 1. Если открыта вкладка "Поставщики"
  if (currentAdminDetailTab === "suppliers") {
    const suppliers = adminSuppliersData[currentDetailId] || [];
    const filteredSup = suppliers.filter(function(sup) {
      return (
        (sup.name || "").toLowerCase().includes(query) ||
        (sup.inn || "").toLowerCase().includes(query) ||
        (sup.address || "").toLowerCase().includes(query) ||
        (sup.contacts || "").toLowerCase().includes(query)
      );
    });

    if (filteredSup.length === 0) {
      positionsListEl.innerHTML = '<div style="padding: 32px; text-align: center; color: #888;">Поставщики не найдены</div>';
      return;
    }

    positionsListEl.innerHTML = filteredSup.map(function(sup) {
      return (
        '<div class="position-row supplier-row">' +
          '<div><span class="supplier-cell-label">Организация</span><div class="supplier-cell-title">' + sup.name + '</div></div>' +
          '<div><span class="supplier-cell-label">ИНН</span><div class="supplier-cell-text">' + sup.inn + '</div></div>' +
          '<div><span class="supplier-cell-label">КПП</span><div class="supplier-cell-text">' + sup.kpp + '</div></div>' +
          '<div><span class="supplier-cell-label">Адрес</span><div class="supplier-cell-text">' + sup.address + '</div></div>' +
          '<div><span class="supplier-cell-label">Контактные данные</span><div class="supplier-cell-text">' + sup.contacts + '</div></div>' +
          '<div></div>' +
        '</div>'
      );
    }).join("");
    return;
  }

  // 2. Если открыта вкладка "Заменяемое" или "Запрашиваемое" оборудование
  const positions = currentAdminDetailTab === "replaced"
    ? (adminReplacedData[currentDetailId] || [])
    : (requestPositionsData[currentDetailId] || []);

  const filtered = positions.filter(function(pos) {
    return (
      pos.mark.toLowerCase().includes(query) ||
      pos.description.toLowerCase().includes(query) ||
      (pos.manufacturer || "").toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    positionsListEl.innerHTML = '<div style="padding: 32px; text-align: center; color: #888;">Позиции не найдены</div>';
    return;
  }

  positionsListEl.innerHTML = filtered.map(function(pos, idx) {
    const bookmarkClass = pos.saved ? "pos-bookmark-btn saved" : "pos-bookmark-btn";
    return (
      '<div class="position-row">' +
        '<div class="pos-main">' +
          '<div class="pos-mark-row">' +
            '<span class="pos-mark-label">Марка</span>' +
            '<span class="pos-mark-value">' + pos.mark + '</span>' +
          '</div>' +
          '<div class="pos-description">' + pos.description + '</div>' +
        '</div>' +
        '<div class="pos-manufacturer">' +
          '<span class="pos-man-label">Изготовитель</span>' +
          '<span class="pos-man-value">' + pos.manufacturer + '</span>' +
        '</div>' +
        '<div class="pos-qty-grid">' +
          '<span class="pos-qty-label">Ед.изм.</span>' +
          '<span class="pos-qty-value">' + pos.unit + '</span>' +
        '</div>' +
        '<div class="pos-code">' + pos.specCode + '</div>' +
        '<button class="' + bookmarkClass + '" onclick="togglePositionBookmark(' + idx + ')" title="В закладки">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="' + (pos.saved ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>' +
          '</svg>' +
        '</button>' +
      '</div>'
    );
  }).join("");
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


function switchAdminDetailTab(tabName) {
  currentAdminDetailTab = tabName;
  detailSearchQuery = "";
  const detailSearchEl = document.getElementById("detailSearchInput");
  if (detailSearchEl) detailSearchEl.value = "";

  updateAdminDetailTabUI();
  renderPositions();
}

function updateAdminDetailTabUI() {
  document.querySelectorAll("[data-admin-tab]").forEach(function(btn) {
    btn.classList.toggle("active", btn.dataset.adminTab === currentAdminDetailTab);
  });
}




// =========================================
// ПРЕДПРОСМОТР КОНКРЕТНЫХ ФАЙЛОВ ПО ИМЕНИ
// =========================================

const filePreviewsContent = {
  "Запрос на ТКП №343.docx":
    '<div style="font-size: 15px; font-weight: 700; margin-bottom: 12px; color: #222;">Заявка на ТКП (Запрос № 343)</div>' +
    '<table class="preview-table" style="border: 1px solid #d5d5d5;">' +
      '<tbody>' +
        '<tr><td style="width: 38%; background: #f9f9f9;">Шифр объекта</td><td>02.0656(1)</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Код в СПиУИ</td><td>001.2026.10000018</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Наименование объекта</td><td>Реконструкция устройств связи на станции Юша, 20 путь 2 этап</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Статус запроса</td><td><strong>Запрос № 343</strong></td></tr>' +
      '</tbody>' +
    '</table>',

  "Заявка на №343.xlsx":
    '<table class="preview-table">' +
      '<thead>' +
        '<tr>' +
          '<th style="width: 40px;">№</th>' +
          '<th style="width: 180px;">Марка</th>' +
          '<th>Наименование оборудования</th>' +
          '<th style="width: 200px;">Предприятие-изготовитель</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        '<tr><td>1</td><td><strong>СТП-10/27,5/0,23 УХЛ1</strong></td><td>Подстанция столбовая трансформаторная</td><td>Энерго-Импульс+, Хабаровск</td></tr>' +
        '<tr><td>2</td><td><strong>РГ-1б-35II/1000-20 УХЛ1</strong></td><td>Разъединитель серии РГ, 35 кВ, 1000А</td><td>ЗЭТО, Великие Луки</td></tr>' +
        '<tr><td>3</td><td><strong>ПРГ-00-5 УХЛ1</strong></td><td>Электропривод стрелочный</td><td>ЗЭТО, Великие Луки</td></tr>' +
        '<tr><td>4</td><td><strong>OptiDin BM63-1В50 УХЛ3</strong></td><td>Модульный автоматический 1 полюсный выключатель</td><td>КЭАЗ, г. Курск</td></tr>' +
        '<tr><td>5</td><td><strong>OptiDin BM63-3С40-УХЛ3</strong></td><td>Модульный автоматический 3 полюсный выключатель</td><td>КЭАЗ, г. Курск</td></tr>' +
      '</tbody>' +
    '</table>',

  "Запрос на ТКП №344.docx":
    '<div style="font-size: 15px; font-weight: 700; margin-bottom: 12px; color: #222;">Заявка на ТКП (Запрос № 343)</div>' +
    '<table class="preview-table" style="border: 1px solid #d5d5d5;">' +
      '<tbody>' +
        '<tr><td style="width: 38%; background: #f9f9f9;">Шифр объекта</td><td>1903/Х-СЦБ4.04(1)</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Код в СПиУИ</td><td>001.2022.10002778</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Наименование объекта</td><td>Второй главный путь на перегоне Мукунга - Солони Дальневосточной железной дороги</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Статус запроса</td><td><strong>-</strong></td></tr>' +
      '</tbody>' +
    '</table>',

  "Заявка на №344.xlsx":
    '<table class="preview-table">' +
      '<thead>' +
        '<tr>' +
          '<th style="width: 40px;">№</th>' +
          '<th style="width: 180px;">Марка</th>' +
          '<th>Наименование оборудования</th>' +
          '<th style="width: 200px;">Предприятие-изготовитель</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        '<tr><td>1</td><td><strong>ABB S2C-H11L</strong></td><td>Вспомогательный контактный комплект 1НЗ+1НО S2C-H11L (Контакт дополнительный для S200 (1НО+1НЗ, монтаж слева) 2CDS200936R0001</td><td>ABB (АББ), Швеция/Швейцария</td></tr>' +
        '<tr><td>2</td><td><strong>ABB S201-C3</strong></td><td>Выключатель модульный автоматический серии S200 с характеристикой срабатывания C, ном. ток 3 А 2CDS251001R0034</td><td>ABB (АББ), Швеция/Швейцария</td></tr>' +
      '</tbody>' +
    '</table>',

  "Запрос на ТКП №341.docx":
    '<div style="font-size: 15px; font-weight: 700; margin-bottom: 12px; color: #222;">Заявка на ТКП (Запрос № 341)</div>' +
    '<table class="preview-table" style="border: 1px solid #d5d5d5;">' +
      '<tbody>' +
        '<tr><td style="width: 38%; background: #f9f9f9;">Шифр объекта</td><td>02.0600</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Код в СПиУИ</td><td>001.2025.10038602</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Наименование объекта</td><td>Установка автоматической переездной сигнализации с автоматическими шлагбаумами на необслуживаемом дежурным работником железнодорожном переезде 1511 км Каргала – Оренбург</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Статус запроса</td><td><strong>Первичный запрос № 341</strong></td></tr>' +
      '</tbody>' +
    '</table>',

  "Заявка на №341.xlsx":
    '<table class="preview-table">' +
      '<thead>' +
        '<tr>' +
          '<th style="width: 40px;">№</th>' +
          '<th style="width: 140px;">Марка</th>' +
          '<th>Наименование оборудования</th>' +
          '<th style="width: 210px;">Предприятие-изготовитель</th>' +
          '<th style="width: 160px;">Примечание/ОЛ</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        '<tr><td>1</td><td><strong>ЩУР-1</strong></td><td>Щит силовой</td><td>АБИЭЛТ, г. Москва</td><td>02.0600-ЭС1.ОЛ3</td></tr>' +
        '<tr><td>2</td><td><strong>КТПОЛ</strong></td><td>Комплектная трансформаторная подстанция</td><td>ООО НПП "ЭЛЕКТРОМАШ"</td><td>02.0600-ЭС1.ОЛ2</td></tr>' +
        '<tr><td>3</td><td><strong>КТПОЛ</strong></td><td>Комплектная трансформаторная подстанция</td><td>ООО НПП "ЭЛЕКТРОМАШ"</td><td>02.0600-ЭС1.ОЛ1</td></tr>' +
      '</tbody>' +
    '</table>',

  "Запрос на ТКП №342.docx":
    '<div style="font-size: 15px; font-weight: 700; margin-bottom: 12px; color: #222;">Заявка на ТКП (Запрос № 342)</div>' +
    '<table class="preview-table" style="border: 1px solid #d5d5d5;">' +
      '<tbody>' +
        '<tr><td style="width: 38%; background: #f9f9f9;">Шифр объекта</td><td>12.1000</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Код в СПиУИ</td><td>001.2025.10040536</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Наименование объекта</td><td>Удлинение путей на железнодорожной станции Дипкун</td></tr>' +
        '<tr><td style="background: #f9f9f9;">Статус запроса</td><td><strong>Первичный запрос № 342</strong></td></tr>' +
      '</tbody>' +
    '</table>',

  "Заявка на №342.xlsx":
    '<table class="preview-table">' +
      '<thead>' +
        '<tr>' +
          '<th style="width: 40px;">№</th>' +
          '<th style="width: 170px;">Марка</th>' +
          '<th>Наименование оборудования</th>' +
          '<th style="width: 190px;">Предприятие-изготовитель</th>' +
          '<th style="width: 210px;">Примечание/ОЛ</th>' +
        '</tr>' +
      '</thead>' +
      '<tbody>' +
        '<tr><td>1</td><td><strong>ЯВ-РУСМ8104-А170А</strong></td><td>Устройство комплектное низковольтное</td><td>Электроаппарат, Чебоксары</td><td>00-005321 ТУ 3434-001-99475783-2012 ЯВ-РУСМ8104-А170А УХЛ1, IP54</td></tr>' +
        '<tr><td>2</td><td><strong>Abox Pro 060-6 мм 2</strong></td><td>Распределительная коробка (с клеммами)</td><td>Spelsberg, Германия</td><td></td></tr>' +
      '</tbody>' +
    '</table>',


};

function openFilePreview(event, requestId, fileName) {
  event.preventDefault();
  event.stopPropagation();

  const req = requests.find(function(r) { return r.id === requestId; });
  const modalEl = document.getElementById("docPreviewModal");
  const titleEl = document.getElementById("docModalTitle");
  const formatEl = document.getElementById("docModalFormat");
  const subtitleEl = document.getElementById("docModalSubtitle");
  const bodyEl = document.getElementById("docModalBody");
  const downloadBtnEl = document.getElementById("docModalDownloadBtn");

  if (!modalEl) return;

  // Определяем расширение файла для бейджа (XLSX, DOCX, PDF)
  const ext = (fileName.split(".").pop() || "FILE").toUpperCase();
  formatEl.textContent = ext;
  formatEl.style.backgroundColor = ext === "DOCX" ? "#2b579a" : (ext === "PDF" ? "#c8232c" : "#217346");

  titleEl.textContent = fileName;
  if (req) {
    subtitleEl.textContent = "Запрос № " + req.id + " | Шифр объекта: " + req.projectNumber + " | " + req.title;
  }

  // Привязываем кнопку "Скачать файл" к реальному файлу с диска
  if (downloadBtnEl) {
    downloadBtnEl.href = fileName;
    downloadBtnEl.setAttribute("download", fileName);
  }

  // Подставляем захардкоженное превью для этого файла (или заглушку, если ещё не заполнено)
  bodyEl.innerHTML = filePreviewsContent[fileName] ||
    '<div style="padding: 24px; text-align: center; color: #666;">Предпросмотр для файла <strong>' + fileName + '</strong> готов к заполнению. Нажмите «Скачать файл», чтобы загрузить оригинал.</div>';

  modalEl.style.display = "flex";
}

function closeDocModal() {
  const modalEl = document.getElementById("docPreviewModal");
  if (modalEl) modalEl.style.display = "none";
}



// =========================================
// ВСПЛЫВАЮЩИЙ ЧАТ ДЛЯ ВКЛАДКИ "СООБЩЕНИЯ"
// =========================================

const customChatMessagesData = {
  "341": [
    {
      author: "Иванов А.А. (Администратор БД)",
      text: "Добрый день! Направили запрос № 341 по переезду 1511 км Каргала - Оренбург. Просьба проверить опросный лист ОЛ3 по щиту силовому.",
      time: "15:05",
      type: "outgoing"
    },
    {
      author: "Юша Я.М. (ОМНТ)",
      text: "Здравствуйте! Заявку приняли в работу, сегодня разошлём запрос производителям для получения актуальных ТКП.",
      time: "15:18",
      type: "incoming"
    }
  ],
  "340": [
    {
      author: "Иванов А.А. (Администратор БД)",
      text: "Коллеги, добрый день. По станции Сортировочная-Московская срочно требуется актуализация КП по шкафам МПЦ-ЭЛ.",
      time: "12:20",
      type: "outgoing"
    },
    {
      author: "Юша Я.М. (ОМНТ)",
      text: "Принято. Уточните, пожалуйста, в комплекте поставки учитывать ЗИП на 2 года эксплуатации?",
      time: "12:34",
      type: "incoming"
    },
    {
      author: "Иванов А.А. (Администратор БД)",
      text: "Да, согласно заданию на проектирование ЗИП обязательно включаем отдельной строкой в спецификацию.",
      time: "12:41",
      type: "outgoing"
    },
    {
      author: "Юша Я.М. (ОМНТ)",
      text: "Хорошо, зафиксировали. Ожидаем ответ от АО «ЭЛТЕЗА» до конца недели.",
      time: "12:45",
      type: "incoming"
    }
  ]
};

function openJivoChat(requestId) {
  const req = requests.find(function(r) { return r.id === requestId && r.tab === "custom"; }) ||
              requests.find(function(r) { return r.id === requestId; });

  const widgetEl = document.getElementById("jivoChatWidget");
  const titleEl = document.getElementById("jivoChatTitle");
  const subtitleEl = document.getElementById("jivoChatSubtitle");
  const messagesEl = document.getElementById("jivoChatMessages");

  if (!widgetEl || !messagesEl) return;

  if (titleEl) titleEl.textContent = "Чат по запросу № " + requestId;
  if (subtitleEl && req) subtitleEl.textContent = "Шифр объекта: " + req.projectNumber + " • " + req.initiator;

  const messages = customChatMessagesData[requestId] || [];
  messagesEl.innerHTML = messages.map(function(msg) {
    const alignClass = msg.type === "outgoing" ? "chat-msg-outgoing" : "chat-msg-incoming";
    return (
      '<div class="chat-msg ' + alignClass + '">' +
        '<div class="chat-msg-author">' + msg.author + '</div>' +
        '<div>' + msg.text + '</div>' +
        '<div class="chat-msg-time">' + msg.time + '</div>' +
      '</div>'
    );
  }).join("");

  widgetEl.style.display = "flex";
}

function closeJivoChat() {
  const widgetEl = document.getElementById("jivoChatWidget");
  if (widgetEl) widgetEl.style.display = "none";
}
