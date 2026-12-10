
// تحديد زر الترحيب ورسالة الترحيب
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");

// تنفيذ رسالة الترحيب عند الضغط على الزر
welcomeBtn.addEventListener("click", function() {

    welcomeMessage.textContent =
        "مرحبًا بك في بحثنا عن لغة JavaScript! نتمنى لك قراءة ممتعة ومفيدة.";

});
