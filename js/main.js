/*TK4 - TAB VIEW*/
function openTab(tabName) {
  const tabs = document.querySelectorAll(".tab-content");
  tabs.forEach(tab => tab.style.display = "none");

  const activeTab = document.getElementById(tabName);
  if (activeTab) {
    activeTab.style.display = "block";
  }
}

/*TK5 - ACCORDION */
function toggleAccordion(id) {
  const content = document.getElementById(id);
  if (!content) return;

  content.classList.toggle("active");

  if (content.classList.contains("active")) {
    content.style.maxHeight = content.scrollHeight + "px";
  } else {
    content.style.maxHeight = "0";
  }
}

/*K3 PASSWORD CHECK*/
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reg-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    const p1 = document.getElementById("pass1").value;
    const p2 = document.getElementById("pass2").value;
    const msg = document.getElementById("error-msg");

    if (p1 !== p2) {
      e.preventDefault();
      msg.textContent = "❌ Mật khẩu không khớp!";
      msg.style.color = "red";
    } else {
      msg.textContent = "";
    }
  });
});

/*K7 - PARALLAX*/
window.addEventListener("scroll", () => {
  const items = document.querySelectorAll(".parallax");

  items.forEach(item => {
    const speed = item.dataset.speed || 0.4;
    const offset = window.scrollY * speed;
    item.style.transform = `translateY(${offset}px)`;
  });
});


/*K8 - BMI*/
/* K8 - BMI */
function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const result = document.getElementById("result");

  if (!weight || !height || height <= 0) {
    result.textContent = "⚠️ Nhập dữ liệu hợp lệ nha công chúa!";
    result.style.color = "red";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(2);
  let type = "";

  if (bmi < 18.5) type = "Thiếu cân 😢";
  else if (bmi < 25) type = "Bình thường 💖";
  else type = "Thừa cân ⚠️";

  result.style.color = "#6c63ff";
  result.textContent = `BMI của bạn là ${bmi} – ${type}`;
}
