import 'bootstrap/dist/css/bootstrap.min.css';
import '../scss/lab1.scss';

// 🎯 ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ (ДО DOMContentLoaded)
let currentModal = null;
let currentModalIndex = 0;
const modals = ['modal1', 'modal2', 'modal3', 'modal4', 'modal5', 'modal6'];

// Функция переключения модалок
function switchModal(modalId) {
  if (currentModal) {
    const oldModal = bootstrap.Modal.getInstance(currentModal);
    if (oldModal) oldModal.hide();
  }

  currentModal = document.getElementById(modalId);
  if (currentModal && window.bootstrap) {
    const newModal = new bootstrap.Modal(currentModal);
    newModal.show();
    currentModalIndex = modals.indexOf(modalId);
  }
}

// Инициализация после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
  // Toast
  document.querySelectorAll('.btn-load').forEach(btn => {
    btn.addEventListener('click', function() {
      const toastEl = document.getElementById('loadToast');
      if (toastEl && window.bootstrap) {
        const toast = new window.bootstrap.Toast(toastEl);
        toast.show();
      }
    });
  });

  // Popovers
  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
  popoverTriggerList.forEach(popoverTriggerEl => {
    new window.bootstrap.Popover(popoverTriggerEl);
  });

  // Отслеживание открытия модалок
  document.querySelectorAll('[data-bs-target]').forEach(btn => {
    btn.addEventListener('click', function() {
      const targetId = this.getAttribute('data-bs-target').substring(1);
      currentModalIndex = modals.indexOf(targetId);
      currentModal = document.getElementById(targetId);
    });
  });
});

document.addEventListener('keydown', function(e) {
  if (!currentModal || !bootstrap.Modal.getInstance(currentModal)) return;

  if (e.key === 'ArrowRight') {
    e.preventDefault();
    currentModalIndex = (currentModalIndex + 1) % modals.length;
    switchModal(modals[currentModalIndex]);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    currentModalIndex = (currentModalIndex - 1 + modals.length) % modals.length;
    switchModal(modals[currentModalIndex]);
  }
});
