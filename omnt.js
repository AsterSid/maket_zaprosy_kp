// Данные запросов для роли ОМНТ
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
    status: "new",
    tab: "received",
    equipmentFile: "111.xlsx",
    mailingFile: "333.xlsx",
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
    status: "new",
    tab: "received",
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
    tab: "sent",
    files: ["Запрос на ТКП №343.docx", "Заявка на №343.xlsx"]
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
    id: "342",
    title: "Удлинение путей на железнодорожной станции Дипкун",
    section: "Энергетика",
    initiator: "ГТСС",
    projectNumber: "12.1000",
    objectCode: "001.2025.10040536",
    positions: 2,
    date: "18/11/2026 - 15:03:21",
    timestamp: 1795010601,
    status: "new",
    tab: "custom",
    circleCount: 4
  }
];

// Позиции оборудования для экрана детализации (ОМНТ)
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
      manufacturer: "Энерго-Импульс+, Хабаровск",
      unit: "шт.",
      specCode: "-"
    },
    {
      mark: "РГ-1б-35II/1000-20 УХЛ1",
      description: "Разъединитель серии РГ, на ном.напряжение 35 кВ, ном.ток 1000А, однополюсный, с м/к, с полимерной изоляцией",
      manufacturer: "ЗЭТО, Великие Луки",
      unit: "шт.",
      specCode: "-"
    },
    {
      mark: "ПРГ-00-5 УХЛ1",
      description: "Электропривод стрелочный с внутренним замыканием и бесконтактным автопереключателем",
      manufacturer: "ЗЭТО, Великие Луки",
      unit: "шт.",
      specCode: "-"
    },
    {
      mark: "OptiDin BM63-1В50 УХЛ3",
      description: "Модульный автоматический 1 полюсный выключатель",
      manufacturer: "КЭАЗ , г. Курск",
      unit: "шт.",
      specCode: "-"
    },
    {
      mark: "OptiDin BM63-3С40-УХЛ3",
      description: "Модульный автоматический 3 полюсный выключатель",
      manufacturer: "КЭАЗ , г. Курск",
      unit: "шт.",
      specCode: "-"
    }
  ]

};

// Предлагаемое оборудование (изначально пустое, заполняется из Excel)
const requestOfferedData = {
  "343": [
    {
      mark: "СТП-10/27,5/0,23-2УХЛ1",
      description: "Подстанция столбовая трансформаторная, без ВЧЗ, с разъединителем однополюсным с одним заземляющим ножом РДЗ1-35/1000УХЛ1, ручным приводом ПР-09УХЛ1, установка на двух стойках С1,85, с трансформатором ОСГЗ-10/27,5/0,23УХЛ1, без РУНН., покрытие - цинк.",
      unit: "шт",
      specCode: "-"
    },
    {
      mark: "РГП.1б-35/1000-20УХЛ1",
      description: "Разъединитель однополюсный с приводами ручными ПРГ-00-5УХЛ1, ПРГ-01-5УХЛ1, без М/К",
      unit: "шт",
      specCode: "-"
    },
    {
      mark: "OptiDin BM63-1В50-УХЛ3 (260496)",
      description: "Выключатель автоматический модульный",
      unit: "шт",
      specCode: "-"
    },
    {
      mark: "OptiDin BM63-3С40-УХЛ3 (260798)",
      description: "Выключатель автоматический модульный",
      unit: "шт",
      specCode: "-"
    }
  ]

};


// Поставщики для вкладки "Поставщики" в детализации ОМНТ
const requestSuppliersData = {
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
  ],

};

let currentDetailTab = "requested";


let requests = initialRequests.slice();
let currentTab = "received";
let currentStatus = null;
let searchQuery = "";
let sortType = "default";
let currentDetailId = null;
let detailSearchQuery = "";

const cardsListEl = document.getElementById("cardsList");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

// Отрисовка карточек (ОМНТ)
function renderCards() {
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

    const filesArray = item.files || ["111.xlsx", "222.docx"];
    const filesListHTML =
      '<div class="card-files-under-code" onclick="event.stopPropagation()">' +
        filesArray.map(function(fileName) {
          return '<a href="#" onclick="openFilePreview(event, \'' + item.id + '\', \'' + fileName + '\')" class="card-file-link" title="Открыть предпросмотр: ' + fileName + '">' + fileName + '</a>';
        }).join("") +
      '</div>';


    // Специальный упрощённый вид карточки для 5-й вкладки (кружок с числом слева, без лишних иконок)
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
    const isWork = item.status === "work";


    // Жёлтая карточка во вкладке "Отправленные" (№ 343)
        // Зелёная карточка в стиле "Выполнено" во вкладке "Отправленные" (№ 343)
    if (item.status === "omnt") {
      return (
        '<div class="rfq-card card-status-done" onclick="openDetails(\'' + item.id + '\')">' +
          '<div class="card-mail-icon">' +
            '<svg class="chevrons" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
              '<polyline points="13 17 18 12 13 7"></polyline>' +
              '<polyline points="6 17 11 12 6 7"></polyline>' +
            '</svg>' +
            '<svg class="mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<rect x="2" y="4" width="20" height="16" rx="2"></rect>' +
              '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>' +
            '</svg>' +
          '</div>' +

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
             filesListHTML +
          '</div>' +

          '<div class="card-badges-row">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<title>История изменений</title>' +
              '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
              '<polyline points="14 2 14 8 20 8"></polyline>' +
              '<circle cx="12" cy="14" r="3"></circle>' +
              '<polyline points="12 12.5 12 14 13 14.5"></polyline>' +
            '</svg>' +
          '</div>' +

          '<div class="card-meta">' +
            '<span class="meta-label">Позиций</span>' +
            '<span class="meta-value">' + item.positions + '</span>' +
            '<span class="meta-label">Номер</span>' +
            '<span class="meta-value">' + item.id + '</span>' +
            '<span class="meta-label">Дата</span>' +
            '<span class="meta-value">' + item.date + '</span>' +
          '</div>' +

          '<div class="card-actions">' +
            '<span class="action-status-icon status-done-check" title="Выполнено">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
                '<polyline points="20 6 9 17 4 12"></polyline>' +
              '</svg>' +
            '</span>' +
            '<button class="delete-card-btn" title="Отклонить" onclick="deleteRequest(event, \'' + item.id + '\')">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line>' +
                '<line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }







    // Средняя зона: до клика — активная ладонь, после клика — сетка из 3 иконок
    // Две иконки скачивания: Перечень оборудования и Список рассылки
    // Две иконки предпросмотра документов: Перечень оборудования и Список рассылки
    const downloadIconsHTML =
      '<div class="omnt-download-group">' +
        '<button type="button" class="omnt-doc-download-btn" onclick="openDocPreview(event, \'' + item.id + '\', \'equipment\')" title="Заявка">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
            '<polyline points="14 2 14 8 20 8"></polyline>' +
            '<path d="M12 18v-6"></path>' +
            '<path d="m9 15 3 3 3-3"></path>' +
          '</svg>' +
        '</button>' +
        '<button type="button" class="omnt-doc-download-btn" onclick="openDocPreview(event, \'' + item.id + '\', \'mailing\')" title="Запрос">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
            '<polyline points="14 2 14 8 20 8"></polyline>' +
            '<line x1="8" y1="13" x2="16" y2="13"></line>' +
            '<line x1="8" y1="17" x2="13" y2="17"></line>' +
          '</svg>' +
        '</button>' +
      '</div>';




    // Средняя зона: слева рука (или 3 иконки в работе), справа — 2 иконки скачивания
    const middleZoneHTML = isWork
      ? '<div class="omnt-middle-container">' +
          '<div class="omnt-work-badges">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
              '<polyline points="14 2 14 8 20 8"></polyline>' +
              '<circle cx="12" cy="14" r="3"></circle>' +
              '<polyline points="12 12.5 12 14 13 14.5"></polyline>' +
            '</svg>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<circle cx="12" cy="12" r="9"></circle>' +
              '<line x1="5.6" y1="5.6" x2="18.4" y2="18.4"></line>' +
            '</svg>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<rect x="2" y="4" width="20" height="16" rx="2"></rect>' +
              '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>' +
            '</svg>' +
          '</div>' +
          downloadIconsHTML +
        '</div>'
      : '<div class="omnt-middle-container">' +
          '<button type="button" class="send-badge-btn" onclick="setWorkStatus(event, \'' + item.id + '\')" title="Взять в работу">' +
            '<svg class="hand-icon-tall" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path>' +
              '<path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>' +
              '<path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path>' +
              '<path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>' +
            '</svg>' +
          '</button>' +
          downloadIconsHTML +
        '</div>';

        // Правая зона статуса: до клика — тёмная молния, после клика — просто оранжевая рука без кружка
    const statusBadgeHTML = isWork
      ? '<span class="omnt-hand-status" title="В работе">' +
          '<svg class="hand-icon-tall" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path>' +
            '<path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>' +
            '<path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"></path>' +
            '<path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>' +
          '</svg>' +
        '</span>'
      : '<span class="action-status-icon" title="Новый запрос">' +
          '<svg viewBox="0 0 24 24" fill="currentColor">' +
            '<path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"/>' +
          '</svg>' +
        '</span>';
    const workCardClass = isWork ? "rfq-card omnt-rfq-card card-status-omnt" : "rfq-card omnt-rfq-card";

    return (
      '<div class="' + workCardClass + '" onclick="openDetails(\'' + item.id + '\')">' +
        '<div class="card-mail-icon">' +
          '<svg class="chevrons" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
            '<polyline points="13 17 18 12 13 7"></polyline>' +
            '<polyline points="6 17 11 12 6 7"></polyline>' +
          '</svg>' +
          '<svg class="mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<rect x="2" y="4" width="20" height="16" rx="2"></rect>' +
            '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>' +
          '</svg>' +
        '</div>' +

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
          filesListHTML +
        '</div>' +

        middleZoneHTML +

        '<div class="card-meta">' +
          '<span class="meta-label">Позиций</span>' +
          '<span class="meta-value">' + item.positions + '</span>' +
          '<span class="meta-label">Номер</span>' +
          '<span class="meta-value">' + item.id + '</span>' +
          '<span class="meta-label">Дата</span>' +
          '<span class="meta-value">' + item.date + '</span>' +
        '</div>' +

        '<div class="card-actions">' +
          statusBadgeHTML +
          '<button class="delete-card-btn" title="Отклонить" onclick="deleteRequest(event, \'' + item.id + '\')">' +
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

// Однократный перевод заявки в статус "В работе"
function setWorkStatus(event, id) {
  event.stopPropagation();
  const item = requests.find(function(req) { return req.id === id; });
  if (item && item.status !== "work") {
    item.status = "work";
    renderCards();
  }
}


// Переключение статуса Новые <-> В работе по клику на ладонь
function toggleWorkStatus(event, id) {
  event.stopPropagation();
  const item = requests.find(function(req) { return req.id === id; });
  if (item) {
    item.status = item.status === "work" ? "new" : "work";
    renderCards();
  }
}

// Удаление карточки
function deleteRequest(event, id) {
  event.stopPropagation();
  requests = requests.filter(function(item) { return item.id !== id; });
  renderCards();
}
// Переход на экран детализации
function openDetails(id) {
  currentDetailId = id;
  detailSearchQuery = "";
  const detailSearchEl = document.getElementById("detailSearchInput");
  if (detailSearchEl) detailSearchEl.value = "";

  document.getElementById("listView").style.display = "none";
  document.getElementById("detailView").style.display = "block";
  document.getElementById("detailTitle").textContent = "Запрос № " + id;

  const breadcrumbsEl = document.getElementById("breadcrumbs");
  breadcrumbsEl.innerHTML =
    '<a href="index.html" class="breadcrumb-link">Главное меню</a>' +
    '<svg class="breadcrumb-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<line x1="5" y1="12" x2="19" y2="12"></line>' +
      '<polyline points="12 5 19 12 12 19"></polyline>' +
    '</svg>' +
    '<a href="#" class="breadcrumb-link" onclick="showListView(event)">Запросы на коммерческие предложения</a>' +
    '<svg class="breadcrumb-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<line x1="5" y1="12" x2="19" y2="12"></line>' +
      '<polyline points="12 5 19 12 12 19"></polyline>' +
    '</svg>' +
    '<span class="breadcrumb-current">Запрос № ' + id + '</span>';

  currentDetailTab = "requested";

  const req = requests.find(function(r) { return r.id === id; });
  currentDetailRequestTab = req ? req.tab : "received";

  const attachBlock = document.querySelector(".attachment-upload-block");
  const specBtn = document.getElementById("btnSpecDoc");
  const isSentTab = currentDetailRequestTab === "sent";

  if (attachBlock) attachBlock.style.display = isSentTab ? "none" : "block";
  if (specBtn) specBtn.style.display = isSentTab ? "none" : "inline-flex";

  updateDetailTabUI();

  renderPositions();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Возврат к списку запросов
function showListView(event) {
  if (event) event.preventDefault();
  currentDetailId = null;

  document.getElementById("detailView").style.display = "none";
  document.getElementById("listView").style.display = "block";

  const breadcrumbsEl = document.getElementById("breadcrumbs");
  breadcrumbsEl.innerHTML =
    '<a href="index.html" class="breadcrumb-link">Главное меню</a>' +
    '<svg class="breadcrumb-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<line x1="5" y1="12" x2="19" y2="12"></line>' +
      '<polyline points="12 5 19 12 12 19"></polyline>' +
    '</svg>' +
    '<span class="breadcrumb-current">Запросы на коммерческие предложения</span>';

  renderCards();
}

// Переключение вкладок детализации ("Оборудование" / "Поставщики")
function switchDetailTab(tabName) {
  currentDetailTab = tabName;
  detailSearchQuery = "";
  const detailSearchEl = document.getElementById("detailSearchInput");
  if (detailSearchEl) detailSearchEl.value = "";

  updateDetailTabUI();
  renderPositions();
}

function updateDetailTabUI() {
  document.querySelectorAll("[data-detail-tab]").forEach(function(btn) {
    btn.classList.toggle("active", btn.dataset.detailTab === currentDetailTab);
  });

  const btnEq = document.getElementById("btnImportEquipment");
  const btnSup = document.getElementById("btnImportSuppliers");
  const isSentTab = currentDetailRequestTab === "sent";

  if (btnEq) {
    btnEq.style.display = (!isSentTab && currentDetailTab === "offered") ? "inline-flex" : "none";
  }
  if (btnSup) {
    btnSup.style.display = (!isSentTab && currentDetailTab === "suppliers") ? "inline-flex" : "none";
  }
}


// Пересчёт счётчиков на всех 3 вкладках
function updateDetailTabCounters() {
  const reqCountEl = document.getElementById("requestedTabCount");
  const offCountEl = document.getElementById("offeredTabCount");
  const supCountEl = document.getElementById("suppliersTabCount");

  const reqTotal = (requestPositionsData[currentDetailId] || []).length;
  const offTotal = (requestOfferedData[currentDetailId] || []).length;
  const supTotal = (requestSuppliersData[currentDetailId] || []).length;

  if (reqCountEl) reqCountEl.textContent = reqTotal;
  if (offCountEl) offCountEl.textContent = offTotal;
  if (supCountEl) supCountEl.textContent = supTotal;
}



// Отрисовка списка (Оборудование или Поставщики)
function renderPositions() {
  const positionsListEl = document.getElementById("positionsList");
  if (!positionsListEl) return;

  updateDetailTabCounters();

  const query = detailSearchQuery.toLowerCase();

  // Если открыта вкладка "Поставщики"
  // Если открыта вкладка "Поставщики"
  if (currentDetailTab === "suppliers") {
    const suppliers = requestSuppliersData[currentDetailId] || [];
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
    const isOffered = currentDetailTab === "offered";
    const positions = isOffered
      ? (requestOfferedData[currentDetailId] || [])
      : (requestPositionsData[currentDetailId] || []);

    const filtered = positions.filter(function(pos) {
      return (
        pos.mark.toLowerCase().includes(query) ||
        pos.description.toLowerCase().includes(query)
      );
    });

    if (filtered.length === 0) {
      const emptyText = isOffered
        ? 'Список предлагаемого оборудования пуст. Нажмите «Загрузить оборудование», чтобы вставить данные из Excel.'
        : 'Позиции не найдены';
      positionsListEl.innerHTML = '<div style="padding: 32px; text-align: center; color: #888;">' + emptyText + '</div>';
      return;
    }
    positionsListEl.innerHTML = filteredSup.map(function(sup, idx) {
      return (
        '<div class="position-row supplier-row">' +
          '<div>' +
            '<span class="supplier-cell-label">Организация</span>' +
            '<div class="supplier-cell-title">' + (sup.name || "—") + '</div>' +
          '</div>' +
          '<div>' +
            '<span class="supplier-cell-label">ИНН</span>' +
            '<div class="supplier-cell-text">' + (sup.inn || "—") + '</div>' +
          '</div>' +
          '<div>' +
            '<span class="supplier-cell-label">КПП</span>' +
            '<div class="supplier-cell-text">' + (sup.kpp || "—") + '</div>' +
          '</div>' +
          '<div>' +
            '<span class="supplier-cell-label">Адрес</span>' +
            '<div class="supplier-cell-text">' + (sup.address || "—") + '</div>' +
          '</div>' +
          '<div>' +
            '<span class="supplier-cell-label">Контактные данные</span>' +
            '<div class="supplier-cell-text">' + (sup.contacts || "—") + '</div>' +
          '</div>' +
          '<div class="omnt-pos-actions">' +
            '<button type="button" class="pos-action-icon delete-pos" onclick="removeSupplier(' + idx + ')" title="Удалить поставщика">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line>' +
                '<line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }).join("");
    return;
  }


  // Если открыта вкладка "Запрашиваемое" или "Предлагаемое" оборудование
  const isOffered = currentDetailTab === "offered";
  const positions = isOffered
    ? (requestOfferedData[currentDetailId] || [])
    : (requestPositionsData[currentDetailId] || []);

  const filtered = positions.filter(function(pos) {
    return (
      pos.mark.toLowerCase().includes(query) ||
      pos.description.toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    const emptyText = isOffered
      ? 'Список предлагаемого оборудования пуст. Нажмите «Загрузить оборудование», чтобы вставить данные из Excel.'
      : 'Позиции не найдены';
    positionsListEl.innerHTML = '<div style="padding: 32px; text-align: center; color: #888;">' + emptyText + '</div>';
    return;
  }

  positionsListEl.innerHTML = filtered.map(function(pos, idx) {
    const codeHTML = pos.pdfFile
      ? '<a href="' + pos.pdfFile + '" target="_blank" class="pos-code-link" title="Открыть PDF-документ">' + pos.specCode + '</a>'
      : pos.specCode;

    return (
      '<div class="position-row omnt-position-row">' +
        '<div class="pos-main">' +
          '<div class="pos-mark-row">' +
            '<span class="pos-mark-label">Обозначение</span>' +
            '<span class="pos-mark-value">' + pos.mark + '</span>' +
          '</div>' +
          '<div class="pos-description">' + pos.description + '</div>' +
        '</div>' +
        '<div class="pos-qty-grid">' +
          '<span class="pos-qty-label">Ед.изм.</span>' +
          '<span class="pos-qty-value">' + pos.unit + '</span>' +
        '</div>' +
        '<div class="pos-code">' + codeHTML + '</div>' +
        '<div class="omnt-pos-actions">' +
          '<button type="button" class="pos-action-icon" title="Подобрать аналог / ветвление">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<line x1="6" y1="3" x2="6" y2="15"></line>' +
              '<circle cx="18" cy="6" r="3"></circle>' +
              '<circle cx="6" cy="18" r="3"></circle>' +
              '<path d="M18 9a9 9 0 0 1-9 9"></path>' +
            '</svg>' +
          '</button>' +
          '<button type="button" class="pos-action-icon delete-pos" onclick="removePosition(' + idx + ')" title="Удалить позицию">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
              '<line x1="18" y1="6" x2="6" y2="18"></line>' +
              '<line x1="6" y1="6" x2="18" y2="18"></line>' +
            '</svg>' +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }).join("");
}

function removePosition(index) {
  const positions = requestPositionsData[currentDetailId];
  if (positions) {
    positions.splice(index, 1);
    renderPositions();
  }
}

function removeSupplier(index) {
  const suppliers = requestSuppliersData[currentDetailId];
  if (suppliers) {
    suppliers.splice(index, 1);
    renderPositions();
  }
}

// Заглушка для будущего вызова окна вставки из Excel
let currentImportMode = "equipment";

// Открытие модального окна для вставки из Excel
function openExcelImport(mode) {
  currentImportMode = mode || "equipment";

  const modalEl = document.getElementById("excelImportModal");
  const titleEl = document.getElementById("excelModalTitle");
  const hintEl = document.getElementById("excelModalColumnsHint");
  const textareaEl = document.getElementById("excelPasteArea");
  const errorEl = document.getElementById("excelImportError");

  if (currentImportMode === "equipment") {
    if (titleEl) titleEl.textContent = "Загрузка оборудования из Excel";
    if (hintEl) hintEl.innerHTML = "Скопируйте таблицу из Excel <strong>вместе с шапкой столбцов</strong> — система автоматически сопоставит колонки";
  } else {
    if (titleEl) titleEl.textContent = "Загрузка поставщиков из Excel";
    if (hintEl) hintEl.innerHTML = "Формат данных: <strong>Один столбец с названием поставщика</strong> (каждый поставщик с новой строки)";
  }

  if (textareaEl) textareaEl.value = "";
  if (errorEl) {
    errorEl.style.display = "none";
    errorEl.textContent = "";
  }
  if (modalEl) modalEl.style.display = "flex";
  if (textareaEl) textareaEl.focus();
}

function closeExcelImportModal() {
  const modalEl = document.getElementById("excelImportModal");
  if (modalEl) modalEl.style.display = "none";
}

// Обработка вставленных данных и замена списка в интерфейсе
// Разбор буфера обмена Excel с учётом многострочных ячеек в кавычках
function parseExcelClipboard(rawText) {
  const rows = [];
  let currentRow = [];
  let currentCell = "";
  let inQuotes = false;

  for (let i = 0; i < rawText.length; i++) {
    const ch = rawText[i];
    const nextCh = rawText[i + 1];

    if (ch === '"') {
      if (inQuotes && nextCh === '"') {
        currentCell += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "\t" && !inQuotes) {
      currentRow.push(currentCell.trim());
      currentCell = "";
    } else if ((ch === "\r" || ch === "\n") && !inQuotes) {
      if (ch === "\r" && nextCh === "\n") i++;
      currentRow.push(currentCell.trim());
      if (currentRow.some(function(c) { return c.length > 0; })) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = "";
    } else {
      currentCell += ch;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some(function(c) { return c.length > 0; })) {
      rows.push(currentRow);
    }
  }

  return rows;
}

// Обработка вставленных данных с маппингом по названиям столбцов
function processExcelImport() {
  const textareaEl = document.getElementById("excelPasteArea");
  const errorEl = document.getElementById("excelImportError");
  if (!textareaEl || !currentDetailId) return;

  const rawText = textareaEl.value.trim();
  if (!rawText) {
    if (errorEl) {
      errorEl.textContent = "Поле пустое. Скопируйте таблицу из Excel вместе с шапкой (Ctrl+C) и вставьте сюда (Ctrl+V).";
      errorEl.style.display = "block";
    }
    return;
  }

  const rows = parseExcelClipboard(rawText);
  if (rows.length === 0) return;

  // Режим 1: Загрузка оборудования
  if (currentImportMode === "equipment") {
    const headerRow = rows[0].map(function(h) { return h.toLowerCase(); });

    // Ищем индексы нужных колонок по названиям в шапке
    let idxDesc = headerRow.findIndex(function(h) { return h.indexOf("наименование") !== -1 || h.indexOf("характеристик") !== -1; });
    let idxCode = headerRow.findIndex(function(h) { return h.indexOf("опросного") !== -1 || h.indexOf("шифр") !== -1; });
    let idxMark = headerRow.findIndex(function(h, idx) { return idx !== idxCode && (h.indexOf("тип") !== -1 || h.indexOf("марка") !== -1); });
    let idxQty  = headerRow.findIndex(function(h) { return h.indexOf("кол") !== -1; });
    let idxUnit = headerRow.findIndex(function(h) { return h.indexOf("ед") !== -1 || h.indexOf("изм") !== -1; });

    const hasHeader = (idxDesc !== -1 || idxMark !== -1 || idxQty !== -1);
    const startRow = hasHeader ? 1 : 0;

    // Если шапка не найдена, берём порядок колонок по умолчанию как на скриншоте
    if (!hasHeader) {
      idxDesc = 0;
      idxMark = 1;
      idxCode = 2;
      idxQty  = 3;
      idxUnit = 4;
    }

    const newPositions = [];

    for (let i = startRow; i < rows.length; i++) {
      const cols = rows[i];
      const markVal = (idxMark !== -1 && cols[idxMark]) ? cols[idxMark] : "—";
      const descVal = (idxDesc !== -1 && cols[idxDesc]) ? cols[idxDesc] : "—";
      const codeVal = (idxCode !== -1 && cols[idxCode]) ? cols[idxCode] : "—";
      const qtyVal  = (idxQty  !== -1 && cols[idxQty])  ? cols[idxQty]  : "1";
      const unitVal = (idxUnit !== -1 && cols[idxUnit]) ? cols[idxUnit] : "шт.";

      if (markVal !== "—" || descVal !== "—") {
        newPositions.push({
          mark: markVal,
          description: descVal,
          qty: qtyVal,
          unit: unitVal,
          specCode: codeVal
        });
      }
    }

    if (newPositions.length === 0) {
      if (errorEl) {
        errorEl.textContent = "Не удалось распознать строки оборудования. Убедитесь, что скопировали таблицу вместе с шапкой.";
        errorEl.style.display = "block";
      }
      return;
    }

    // Сохраняем загруженные строки во вкладку "Предлагаемое оборудование"
    requestOfferedData[currentDetailId] = newPositions;

    renderPositions();
    closeExcelImportModal();
    return;
  }

  // Режим 2: Загрузка поставщиков с маппингом по столбцам
  if (currentImportMode === "suppliers") {
    const headerRow = rows[0].map(function(h) { return h.toLowerCase(); });

    let idxName     = headerRow.findIndex(function(h) { return h.indexOf("наименование") !== -1 || h.indexOf("организац") !== -1 || h.indexOf("поставщик") !== -1; });
    let idxInn      = headerRow.findIndex(function(h) { return h.indexOf("инн") !== -1; });
    let idxKpp      = headerRow.findIndex(function(h) { return h.indexOf("кпп") !== -1; });
    let idxAddress  = headerRow.findIndex(function(h) { return h.indexOf("адрес") !== -1; });
    let idxContacts = headerRow.findIndex(function(h) { return h.indexOf("контакт") !== -1; });

    const hasHeader = (idxName !== -1 || idxInn !== -1 || idxKpp !== -1);
    const startRow = hasHeader ? 1 : 0;

    if (!hasHeader) {
      idxName     = 0;
      idxInn      = 1;
      idxKpp      = 2;
      idxAddress  = 3;
      idxContacts = 4;
    }

    const newSuppliers = [];

    for (let i = startRow; i < rows.length; i++) {
      const cols = rows[i];
      const nameVal = (idxName !== -1 && cols[idxName]) ? cols[idxName] : "";

      if (nameVal) {
        newSuppliers.push({
          name: nameVal,
          inn: (idxInn !== -1 && cols[idxInn]) ? cols[idxInn] : "—",
          kpp: (idxKpp !== -1 && cols[idxKpp]) ? cols[idxKpp] : "—",
          address: (idxAddress !== -1 && cols[idxAddress]) ? cols[idxAddress] : "—",
          contacts: (idxContacts !== -1 && cols[idxContacts]) ? cols[idxContacts] : "—"
        });
      }
    }

    if (newSuppliers.length === 0) {
      if (errorEl) {
        errorEl.textContent = "Не удалось распознать поставщиков. Убедитесь, что скопировали таблицу из Excel вместе с шапкой.";
        errorEl.style.display = "block";
      }
      return;
    }

    requestSuppliersData[currentDetailId] = newSuppliers;
    renderPositions();
    closeExcelImportModal();
  }

}




function togglePositionBookmark(index) {
  const positions = requestPositionsData[currentDetailId];
  if (positions && positions[index]) {
    positions[index].saved = !positions[index].saved;
    renderPositions();
  }
}

// Вкладки
document.querySelectorAll(".tab-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".tab-btn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    currentTab = btn.dataset.tab;
    renderCards();
  });
});

// Фильтры статусов
document.querySelectorAll(".status-chip").forEach(function(chip) {
  chip.addEventListener("click", function() {
    const selectedStatus = chip.dataset.status;
    if (currentStatus === selectedStatus) {
      chip.classList.remove("active");
      currentStatus = null;
    } else {
      document.querySelectorAll(".status-chip").forEach(function(c) { c.classList.remove("active"); });
      chip.classList.add("active");
      currentStatus = selectedStatus;
    }
    renderCards();
  });
});

// Поиск и сортировка
if (searchInput) {
  searchInput.addEventListener("input", function(e) {
    searchQuery = e.target.value;
    renderCards();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", function(e) {
    sortType = e.target.value;
    renderCards();
  });
}

const detailSearchInput = document.getElementById("detailSearchInput");
if (detailSearchInput) {
  detailSearchInput.addEventListener("input", function(e) {
    detailSearchQuery = e.target.value;
    renderPositions();
  });
}

document.querySelectorAll(".view-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".view-btn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    const positionsListEl = document.getElementById("positionsList");
    if (btn.dataset.view === "grid") {
      positionsListEl.classList.add("grid-mode");
    } else {
      positionsListEl.classList.remove("grid-mode");
    }
  });
});

renderCards();


// Открытие модального окна предпросмотра (Перечень оборудования / Список рассылки)
// Открытие модального окна предпросмотра (Заявка / Запрос)
function openDocPreview(event, requestId, docType) {
  event.stopPropagation();
  currentModalDocType = docType;

  const req = requests.find(function(r) { return r.id === requestId; });
  const modalEl = document.getElementById("docPreviewModal");
  const titleEl = document.getElementById("docModalTitle");
  const formatEl = document.getElementById("docModalFormat");
  const subtitleEl = document.getElementById("docModalSubtitle");
  const bodyEl = document.getElementById("docModalBody");
  const downloadBtnEl = document.getElementById("docModalDownloadBtn");

  if (!modalEl || !req) return;

  subtitleEl.textContent = "Запрос № " + req.id + " | Шифр объекта: " + req.projectNumber + " | " + req.title;

  if (docType === "equipment") {
    formatEl.textContent = "XLSX";
    formatEl.style.backgroundColor = "#217346";
    titleEl.textContent = "Заявка (" + req.projectNumber + ")";

    // Привязываем ваш реальный файл 111.xlsx из папки
    if (downloadBtnEl) {
      downloadBtnEl.href = "Заявка на №341.xlsx";
      downloadBtnEl.setAttribute("download", "Заявка на №341.xlsx");
    }

    bodyEl.innerHTML =
      '<table class="preview-table">' +
        '<thead>' +
          '<tr>' +
            '<th style="width: 40px;">№</th>' +
            '<th style="width: 140px;">Марка</th>' +
            '<th>Наименование оборудования</th>' +
            '<th style="width: 220px;">Предприятие-изготовитель</th>' +
            '<th style="width: 160px;">Примечание/ОЛ</th>' +
          '</tr>' +
        '</thead>' +
        '<tbody>' +
          '<tr>' +
            '<td>1</td>' +
            '<td><strong>ЩУР-1</strong></td>' +
            '<td>Щит силовой</td>' +
            '<td>АБИЭЛТ, г. Москва</td>' +
            '<td>02.0600-ЭС1.ОЛ3</td>' +
          '</tr>' +
          '<tr>' +
            '<td>2</td>' +
            '<td><strong>КТПОЛ</strong></td>' +
            '<td>Комплектная трансформаторная подстанция</td>' +
            '<td>ООО НПП "ЭЛЕКТРОМАШ"</td>' +
            '<td>02.0600-ЭС1.ОЛ2</td>' +
          '</tr>' +
          '<tr>' +
            '<td>3</td>' +
            '<td><strong>КТПОЛ</strong></td>' +
            '<td>Комплектная трансформаторная подстанция</td>' +
            '<td>ООО НПП "ЭЛЕКТРОМАШ"</td>' +
            '<td>02.0600-ЭС1.ОЛ1</td>' +
          '</tr>' +
        '</tbody>' +
      '</table>';
  } else {
    formatEl.textContent = "DOCX";
    formatEl.style.backgroundColor = "#2b579a"; // Фирменный синий цвет Word
    titleEl.textContent = "Запрос на предоставление КП (" + req.projectNumber + ")";

    // Привязываем ваш реальный файл 222.docx из папки
    if (downloadBtnEl) {
      downloadBtnEl.href = "Запрос на ТКП №341.docx";
      downloadBtnEl.setAttribute("download", "Запрос на ТКП №341.docx");
    }

    bodyEl.innerHTML =
      '<div style="font-size: 15px; font-weight: 700; margin-bottom: 12px; color: #222;">' +
        'Заявка на ТКП от « 02 » июля 2026 г.' +
      '</div>' +
      '<table class="preview-table" style="border: 1px solid #d5d5d5;">' +
        '<tbody>' +
          '<tr>' +
            '<td style="width: 38%; background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Филиал</td>' +
            '<td>ООО «Цифровые технологии 1520»</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">ФИО контактного лица</td>' +
            '<td>Черкасова Е.М</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Электронный адрес контактного лица</td>' +
            '<td>e.cherkasova@asfs.dt1520.ru</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">код объекта в СПиУИ ОАО «РЖД» (бизнес-код объекта, прописан в Задании на проектирование)</td>' +
            '<td>001.2025.10038602</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Шифр объекта</td>' +
            '<td>02.0600</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Полное название титула и объекта (этапа)</td>' +
            '<td>«Установка автоматической переездной сигнализации с автоматическими шлагбаумами на необслуживаемом дежурным работником железнодорожном переезде 1511 км Каргала – Оренбург»</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Заказчик</td>' +
            '<td>ДКРС</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Информация по статусу запроса:<br>первичный,<br>дополнение к запросу (№1, №2...),<br>замена оборудования,<br>актуализация КП</td>' +
            '<td><strong style="text-decoration: underline;">Первичный запрос № 341</strong></td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Принадлежность объекта к титулам БАМ, ВП</td>' +
            '<td></td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Реальный срок предоставления ТКП</td>' +
            '<td>До 13.07.26</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Приложения</td>' +
            '<td>Опросный лист - 3</td>' +
          '</tr>' +
          '<tr>' +
            '<td style="background-color: #f9f9f9; border-right: 1px solid #e0e0e0;">Примечание</td>' +
            '<td></td>' +
          '</tr>' +
        '</tbody>' +
      '</table>';
  }

  modalEl.style.display = "flex";
}


// Закрытие модального окна
function closeDocModal(event) {
  const modalEl = document.getElementById("docPreviewModal");
  if (modalEl) {
    modalEl.style.display = "none";
  }
}


let currentModalDocType = "equipment";


// =========================================
// ВСПЛЫВАЮЩИЙ ЧАТ ДЛЯ 5-Й ВКЛАДКИ (ОМНТ)
// =========================================

const customChatMessagesData = {
  "341": [
    {
      author: "Иванов А.А. (Администратор БД)",
      text: "Добрый день! Направили запрос № 341 по переезду 1511 км Каргала - Оренбург. Просьба проверить опросный лист ОЛ3 по щиту силовому.",
      time: "15:05",
      type: "incoming"
    },
    {
      author: "Юша Я.М. (ОМНТ)",
      text: "Здравствуйте! Заявку приняли в работу, сегодня разошлём запрос производителям для получения актуальных ТКП.",
      time: "15:18",
      type: "outgoing"
    }
  ],
  "342": [
    {
      author: "Иванов А.А. (Администратор БД)",
      text: "Коллеги, добрый день. По станции Сортировочная-Московская срочно требуется актуализация КП по шкафам МПЦ-ЭЛ.",
      time: "12:20",
      type: "incoming"
    },
    {
      author: "Юша Я.М. (ОМНТ)",
      text: "Принято. Уточните, пожалуйста, в комплекте поставки учитывать ЗИП на 2 года эксплуатации?",
      time: "12:34",
      type: "outgoing"
    },
    {
      author: "Иванов А.А. (Администратор БД)",
      text: "Да, согласно заданию на проектирование ЗИП обязательно включаем отдельной строкой в спецификацию.",
      time: "12:41",
      type: "incoming"
    },
    {
      author: "Юша Я.М. (ОМНТ)",
      text: "Хорошо, зафиксировали. Ожидаем ответ от АО «ЭЛТЕЗА» до конца недели.",
      time: "12:45",
      type: "outgoing"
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

