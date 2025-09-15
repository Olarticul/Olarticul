// Данные приложения
const appData = {
  schedule: {
    monday: [
      {time: "08:30", subject: "Математика", room: "101"},
      {time: "09:30", subject: "Русский язык", room: "203"},
      {time: "10:30", subject: "История", room: "105"},
      {time: "11:30", subject: "Физика", room: "301"},
      {time: "12:30", subject: "Английский язык", room: "204"}
    ],
    tuesday: [
      {time: "08:30", subject: "Литература", room: "203"},
      {time: "09:30", subject: "Алгебра", room: "101"},
      {time: "10:30", subject: "География", room: "107"},
      {time: "11:30", subject: "Химия", room: "302"},
      {time: "12:30", subject: "Физкультура", room: "Спортзал"}
    ],
    wednesday: [
      {time: "08:30", subject: "Биология", room: "304"},
      {time: "09:30", subject: "Геометрия", room: "101"},
      {time: "10:30", subject: "Русский язык", room: "203"},
      {time: "11:30", subject: "Обществознание", room: "106"},
      {time: "12:30", subject: "Информатика", room: "201"}
    ],
    thursday: [
      {time: "08:30", subject: "Физика", room: "301"},
      {time: "09:30", subject: "История", room: "105"},
      {time: "10:30", subject: "Английский язык", room: "204"},
      {time: "11:30", subject: "Математика", room: "101"},
      {time: "12:30", subject: "ИЗО", room: "205"}
    ],
    friday: [
      {time: "08:30", subject: "Литература", room: "203"},
      {time: "09:30", subject: "Химия", room: "302"},
      {time: "10:30", subject: "Физкультура", room: "Спортзал"},
      {time: "11:30", subject: "География", room: "107"},
      {time: "12:30", subject: "Технология", room: "Мастерская"}
    ]
  },
  photos: [
    {
      id: 1,
      title: "Школьная линейка",
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23f0f8ff'/%3E%3Ctext x='150' y='100' font-family='Arial' font-size='14' text-anchor='middle' fill='%23666'%3EШкольная линейка%3C/text%3E%3C/svg%3E"
    },
    {
      id: 2,
      title: "Урок физики",
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23fff5ee'/%3E%3Ctext x='150' y='100' font-family='Arial' font-size='14' text-anchor='middle' fill='%23666'%3EУрок физики%3C/text%3E%3C/svg%3E"
    },
    {
      id: 3,
      title: "Спортивные соревнования",
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23f0fff0'/%3E%3Ctext x='150' y='100' font-family='Arial' font-size='14' text-anchor='middle' fill='%23666'%3EСпортивные соревнования%3C/text%3E%3C/svg%3E"
    },
    {
      id: 4,
      title: "Выпускной вечер",
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23fff0f5'/%3E%3Ctext x='150' y='100' font-family='Arial' font-size='14' text-anchor='middle' fill='%23666'%3EВыпускной вечер%3C/text%3E%3C/svg%3E"
    }
  ],
  info: {
    schoolName: "ГБОУ СОШ №123",
    address: "Санкт-Петербург, ул. Школьная, д. 15",
    phone: "+7 (812) 123-45-67",
    email: "school123@spb.edu.ru",
    teacherName: "Иванова Мария Петровна",
    teacherPhone: "+7 (812) 987-65-43",
    announcements: [
      {
        date: "14.09.2025",
        title: "Родительское собрание",
        text: "20 сентября в 18:00 состоится общешкольное родительское собрание в актовом зале."
      },
      {
        date: "12.09.2025", 
        title: "Изменение в расписании",
        text: "16 сентября урок физики перенесен с 4-го на 5-й урок."
      }
    ]
  },
  dayNames: {
    monday: "Понедельник",
    tuesday: "Вторник", 
    wednesday: "Среда",
    thursday: "Четверг",
    friday: "Пятница"
  }
};

// Глобальные переменные
let currentView = 'schedule';
let currentDay = 'monday';
let isAdmin = false;

// Основная функция инициализации
function init() {
  // Инициализация навигации
  const navButtons = document.querySelectorAll('.nav-btn[data-view]');
  navButtons.forEach(btn => {
    btn.onclick = function() {
      const viewName = this.getAttribute('data-view');
      showView(viewName);
      
      // Обновить активную кнопку
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    };
  });
  
  // Инициализация селектора дней
  const dayButtons = document.querySelectorAll('.day-btn[data-day]');
  dayButtons.forEach(btn => {
    btn.onclick = function() {
      const dayName = this.getAttribute('data-day');
      selectDay(dayName);
      
      // Обновить активную кнопку
      document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    };
  });
  
  // Инициализация админ панели
  const adminToggle = document.getElementById('adminToggle');
  if (adminToggle) {
    adminToggle.onclick = function() {
      toggleAdminMode();
    };
  }
  
  const lessonForm = document.getElementById('lessonForm');
  if (lessonForm) {
    lessonForm.onsubmit = function(e) {
      e.preventDefault();
      addLesson();
    };
  }
  
  // Инициализация фотогалереи
  initPhotos();
  
  // Инициализация модального окна
  initModal();
  
  // Инициализация информационной страницы
  initInfo();
  
  // Загрузка начальных данных
  renderSchedule(currentDay);
  updateAdminList();
  
  console.log('Приложение инициализировано успешно');
}

// Функция переключения видов
function showView(viewName) {
  // Скрыть все виды
  const allViews = document.querySelectorAll('.view');
  allViews.forEach(view => {
    view.style.display = 'none';
  });
  
  // Показать нужный вид
  const targetView = document.getElementById(viewName + 'View');
  if (targetView) {
    targetView.style.display = 'block';
    currentView = viewName;
    
    // Обновить заголовок
    const titles = {
      'schedule': 'Расписание занятий',
      'admin': 'Панель администратора',
      'photos': 'Галерея фотографий',
      'info': 'Информация'
    };
    
    const titleElement = document.getElementById('pageTitle');
    if (titleElement) {
      titleElement.textContent = titles[viewName] || 'Приложение';
    }
  }
}

// Функция выбора дня
function selectDay(dayName) {
  currentDay = dayName;
  renderSchedule(dayName);
}

// Отображение расписания
function renderSchedule(day) {
  const container = document.getElementById('scheduleList');
  if (!container) return;
  
  const lessons = appData.schedule[day] || [];
  
  if (lessons.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-state-text">Уроков нет</div></div>';
    return;
  }
  
  let html = '';
  lessons.forEach(lesson => {
    html += `
      <div class="lesson-card">
        <div class="lesson-time">${lesson.time}</div>
        <div class="lesson-subject">${lesson.subject}</div>
        <div class="lesson-room">${lesson.room}</div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

// Функция переключения админ режима
function toggleAdminMode() {
  isAdmin = !isAdmin;
  const adminToggle = document.getElementById('adminToggle');
  const adminControls = document.getElementById('adminControls');
  
  if (isAdmin) {
    adminToggle.textContent = 'Выйти из режима администратора';
    adminToggle.className = 'btn btn--primary';
    adminControls.style.display = 'block';
  } else {
    adminToggle.textContent = 'Войти как администратор';
    adminToggle.className = 'btn btn--secondary';
    adminControls.style.display = 'none';
  }
}

// Добавление урока
function addLesson() {
  const day = document.getElementById('lessonDay').value;
  const time = document.getElementById('lessonTime').value;
  const subject = document.getElementById('lessonSubject').value.trim();
  const room = document.getElementById('lessonRoom').value.trim();
  
  if (!time || !subject || !room) {
    alert('Заполните все поля');
    return;
  }
  
  // Проверка на дублирование времени
  const existingLesson = appData.schedule[day].find(lesson => lesson.time === time);
  if (existingLesson) {
    alert(`В ${time} уже есть урок: ${existingLesson.subject}`);
    return;
  }
  
  // Добавление урока
  appData.schedule[day].push({time, subject, room});
  appData.schedule[day].sort((a, b) => a.time.localeCompare(b.time));
  
  // Очистка формы
  document.getElementById('lessonForm').reset();
  
  // Обновление отображения
  if (currentDay === day) {
    renderSchedule(day);
  }
  updateAdminList();
  
  alert('Урок добавлен успешно');
}

// Обновление списка админа
function updateAdminList() {
  const container = document.getElementById('adminScheduleList');
  if (!container) return;
  
  let html = '';
  Object.keys(appData.schedule).forEach(day => {
    const dayName = appData.dayNames[day];
    const lessons = appData.schedule[day];
    
    lessons.forEach((lesson, index) => {
      html += `
        <div class="admin-lesson-item">
          <div class="admin-lesson-info">
            <div class="admin-lesson-day">${dayName}</div>
            <div class="admin-lesson-details">${lesson.time} - ${lesson.subject} (${lesson.room})</div>
          </div>
          <button class="delete-btn" onclick="removeLesson('${day}', ${index})">Удалить</button>
        </div>
      `;
    });
  });
  
  container.innerHTML = html || '<div class="empty-state-text">Расписание пусто</div>';
}

// Удаление урока
function removeLesson(day, index) {
  if (confirm('Удалить урок?')) {
    appData.schedule[day].splice(index, 1);
    
    if (currentDay === day) {
      renderSchedule(day);
    }
    updateAdminList();
    alert('Урок удален');
  }
}

// Инициализация фотографий
function initPhotos() {
  const container = document.getElementById('photoGrid');
  if (!container) return;
  
  let html = '';
  appData.photos.forEach(photo => {
    html += `
      <div class="photo-item" onclick="showPhoto('${photo.url}', '${photo.title}')">
        <img src="${photo.url}" alt="${photo.title}">
        <div class="photo-title">${photo.title}</div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

// Показать фото в модальном окне
function showPhoto(url, title) {
  const modal = document.getElementById('photoModal');
  const img = document.getElementById('modalImage');
  const titleEl = document.getElementById('modalTitle');
  
  if (modal && img && titleEl) {
    img.src = url;
    titleEl.textContent = title;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

// Закрыть модальное окно
function closeModal() {
  const modal = document.getElementById('photoModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

// Инициализация модального окна
function initModal() {
  const modal = document.getElementById('photoModal');
  const closeBtn = document.querySelector('.modal-close');
  const backdrop = document.querySelector('.modal-backdrop');
  
  if (closeBtn) {
    closeBtn.onclick = closeModal;
  }
  
  if (backdrop) {
    backdrop.onclick = closeModal;
  }
  
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
    }
  });
}

// Инициализация информационной страницы
function initInfo() {
  const elements = {
    schoolName: 'schoolName',
    address: 'schoolAddress', 
    phone: 'schoolPhone',
    email: 'schoolEmail',
    teacherName: 'teacherName',
    teacherPhone: 'teacherPhone'
  };
  
  Object.keys(elements).forEach(key => {
    const element = document.getElementById(elements[key]);
    if (element) {
      element.textContent = appData.info[key];
    }
  });
  
  // Объявления
  const announcementsContainer = document.getElementById('announcements');
  if (announcementsContainer) {
    let html = '';
    appData.info.announcements.forEach(item => {
      html += `
        <div class="announcement">
          <div class="announcement-date">${item.date}</div>
          <div class="announcement-title">${item.title}</div>
          <div class="announcement-text">${item.text}</div>
        </div>
      `;
    });
    announcementsContainer.innerHTML = html;
  }
}

// Глобальные функции
window.removeLesson = removeLesson;
window.showPhoto = showPhoto;
window.closeModal = closeModal;

// Запуск приложения
document.addEventListener('DOMContentLoaded', init);