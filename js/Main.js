// دالة تفاعلية مسؤولة عن التغيير بين إظهار وإخفاء كلمة السر
function togglePasswordVisibility(inputId, iconElement) {
    const passwordInput = document.getElementById(inputId);
    
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        // تحويل شكل الأيقونة إلى عين مشطوبة
        iconElement.classList.remove("fa-eye");
        iconElement.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        // إعادة شكل الأيقونة إلى عين مفتوحة
        iconElement.classList.remove("fa-eye-slash");
        iconElement.classList.add("fa-eye");
    }
}
