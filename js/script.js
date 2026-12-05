
/* =================================
   NEXORA - GÖREV YÖNETİM SİSTEMİ
================================= */

// Görevleri tarayıcı hafızasından al
let tasks = JSON.parse(localStorage.getItem("nexoraTasks")) || [];

// Aktif filtre
let currentFilter = "all";

// Görevleri kaydet
function saveTasks() {
    localStorage.setItem("nexoraTasks", JSON.stringify(tasks));
}

// İstatistikleri güncelle
function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const totalElement = document.getElementById("totalTasks");
    const completedElement = document.getElementById("completedTasks");
    const pendingElement = document.getElementById("pendingTasks");

    if (totalElement) totalElement.textContent = total;
    if (completedElement) completedElement.textContent = completed;
    if (pendingElement) pendingElement.textContent = pending;

    const percentElement = document.getElementById("progressPercent");
    const progressFill = document.getElementById("progressFill");

    if (percentElement) {
        percentElement.textContent = "%" + percentage;
    }

    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }
}

// Görevleri ekranda göster
function renderTasks() {

    const taskList = document.getElementById("taskList");

    if (!taskList) return;

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filteredTasks.length === 0) {

        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const icon = document.createElement("span");
        icon.textContent = "✦";

        const heading = document.createElement("h3");
        heading.textContent = "Henüz görev yok";

        const description = document.createElement("p");
        description.textContent = "Yeni bir görev ekleyerek başlayabilirsin.";

        emptyState.append(icon, heading, description);
        taskList.appendChild(emptyState);

        return;
    }

    filteredTasks.forEach(task => {

        const item = document.createElement("div");

        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const left = document.createElement("div");
        left.className = "task-item-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Görevi tamamlandı olarak işaretle");

        checkbox.addEventListener("change", function () {

            task.completed = checkbox.checked;

            saveTasks();
            renderTasks();
            updateStatistics();

        });

        const title = document.createElement("span");
        title.textContent = task.title;

        left.append(checkbox, title);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-task";
        deleteButton.textContent = "Sil";

        deleteButton.addEventListener("click", function () {

            tasks = tasks.filter(item => item.id !== task.id);

            saveTasks();
            renderTasks();
            updateStatistics();

        });

        item.append(left, deleteButton);

        taskList.appendChild(item);

    });

}

// Yeni görev ekleme
function addTask(event) {

    event.preventDefault();

    const input = document.getElementById("taskInput");
    const message = document.getElementById("taskMessage");

    const taskTitle = input.value.trim();

    if (taskTitle === "") {

        message.textContent = "Lütfen bir görev yazın.";
        return;

    }

    if (taskTitle.length < 3) {

        message.textContent = "Görev en az 3 karakter olmalıdır.";
        return;

    }

    const newTask = {
        id: Date.now(),
        title: taskTitle,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    input.value = "";
    message.textContent = "";

    renderTasks();
    updateStatistics();

}

// Filtreleme sistemi
function setupFilters() {

    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            currentFilter = button.dataset.filter;

            renderTasks();

        });

    });

}

// Sayfa açıldığında çalıştır
document.addEventListener("DOMContentLoaded", function () {

    const taskForm = document.getElementById("taskForm");

    if (taskForm) {
        taskForm.addEventListener("submit", addTask);
        setupFilters();
    }

    renderTasks();
    updateStatistics();

});

// =================================
// NEXORA - İLETİŞİM FORMU
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const feedback = document.getElementById("contactFeedback");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        feedback.style.color = "#dc3545";

        if (!name || !email || !subject || !message) {
            feedback.textContent = "Lütfen tüm alanları doldurun.";
            return;
        }

        if (name.length < 3) {
            feedback.textContent = "Ad soyad en az 3 karakter olmalıdır.";
            return;
        }

        if (!emailPattern.test(email)) {
            feedback.textContent = "Lütfen geçerli bir e-posta adresi girin.";
            return;
        }

        if (subject.length < 3) {
            feedback.textContent = "Konu en az 3 karakter olmalıdır.";
            return;
        }

        if (message.length < 10) {
            feedback.textContent = "Mesajınız en az 10 karakter olmalıdır.";
            return;
        }

        feedback.style.color = "#16a36a";
        feedback.textContent = "Mesajınız başarıyla kontrol edildi! Teşekkür ederiz.";

        contactForm.reset();

    });

});
