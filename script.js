const sections = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});
const topicData = {
  1: {
    title: "التعامل مع الضغوط 💡",
    text: "تعلم كيفية تحويل التوتر إلى دافع إيجابي عبر استراتيجيات بسيطة مثل التنفس العميق، كتابة المشاعر، وممارسة الهوايات اليومية."
  },
  2: {
    title: " تنظيم الوقت 🕒",
    text: "ابدأ يومك بتحديد أولوياتك، خصص وقتًا للراحة، وتجنب التسويف من خلال تقسيم المهام إلى خطوات صغيرة قابلة للإنجاز."
  },
  3: {
    title: " الوعي النفسي 🧠",
    text: "تعرف على مشاعرك، راقب أفكارك السلبية، وتعلم كيفية استبدالها بأفكار أكثر واقعية تساعدك على الهدوء والثقة بالنفس."
  },
  4: {
    title: " التغذية والمزاج 🥗",
    text: "ما تأكله يؤثر على حالتك النفسية! تناول أطعمة غنية بالأوميغا 3 والخضروات وقلل من السكريات والكافيين لتحسين مزاجك."
  }
};

function openTopic(id) {
  const modal = document.getElementById("topicModal");
  const title = document.getElementById("topicTitle");
  const text = document.getElementById("topicText");

  title.textContent = topicData[id].title;
  text.textContent = topicData[id].text;

  modal.style.display = "flex";
}

function closeTopic() {
  document.getElementById("topicModal").style.display = "none";
}

/* إغلاق النافذة عند الضغط خارجها */
window.onclick = function(event) {
  const modal = document.getElementById("topicModal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
}
