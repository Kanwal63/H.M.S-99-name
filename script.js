// حضرت محمد ﷺ کے 99 اسماء مبارکہ
const prophetNames = [
  "محمد ﷺ","احمد ﷺ","حامد ﷺ","محمود ﷺ","قاسم ﷺ","عاقب ﷺ",
  "حاشر ﷺ","مقفی ﷺ","فاتح ﷺ","خاتم ﷺ","عابد ﷺ","زاہد ﷺ",
  "ساجد ﷺ","شاکر ﷺ","صابر ﷺ","طاہر ﷺ","مطہر ﷺ","ناصر ﷺ",
  "منصور ﷺ","نصیر ﷺ","بشیر ﷺ","نذیر ﷺ","داعی ﷺ","شفیع ﷺ",
  "مشفع ﷺ","مجیب ﷺ","رحمۃ للعالمین ﷺ","سید المرسلین ﷺ",
  "سید الاولین ﷺ","سید الاخرین ﷺ","سید ولد آدم ﷺ","سید العرب ﷺ",
  "سید العجم ﷺ","سید القبلتین ﷺ","سید الحرمین ﷺ","سید الثقلین ﷺ",
  "سید الدارین ﷺ","سید البطحاء ﷺ","سید المشرقین ﷺ","سید المغربین ﷺ",
  "سید البیداء ﷺ","سید الجبلین ﷺ","سید الوادیین ﷺ","سید البحرین ﷺ",
  "سید البرین ﷺ","نبی التوبہ ﷺ","نبی الرحمة ﷺ","نبی الملحمة ﷺ",
  "نبی السلام ﷺ","نبی النصر ﷺ","نبی العافیة ﷺ","نبی الهدي ﷺ",
  "نبی الحق ﷺ","نبی التوبة ﷺ","نبی الصدق ﷺ","نبی الأمي ﷺ",
  "نبی الفتح ﷺ","نبی التوحید ﷺ","نبی المعراج ﷺ","نبی الشفاعة ﷺ",
  "نبی القبلتین ﷺ","نبی الحرمین ﷺ","نبی المدینة ﷺ","نبی البطحاء ﷺ",
  "نبی المسجد الأقصی ﷺ","نبی بدر ﷺ","نبی أحد ﷺ","نبی الخندق ﷺ",
  "نبی حنین ﷺ","نبی تبوک ﷺ","نبی مكة ﷺ","نبی المدینہ ﷺ",
  "نبی العرب ﷺ","نبی العجم ﷺ","نبی المشرق ﷺ","نبی المغرب ﷺ",
  "نبی الصفا ﷺ","نبی المروة ﷺ","نبی الكعبة ﷺ","نبی الحجر الأسود ﷺ",
  "نبی زمزم ﷺ","نبی الطائف ﷺ","نبی اليمن ﷺ","نبی الشام ﷺ",
  "نبی العراق ﷺ","نبی مصر ﷺ","نبی البحر ﷺ","نبی البر ﷺ",
  "نبی الوحي ﷺ","نبی القرآن ﷺ","نبی الفرقان ﷺ","نبی الإسلام ﷺ",
  "نبی الإيمان ﷺ","نبی الإحسان ﷺ","نبی الإخلاص ﷺ","نبی العدل ﷺ",
  "نبی النور ﷺ","نبی الكوثر ﷺ","نبی اللواء الحمد ﷺ"
];

let targetWord = "";
const wordsContainer = document.getElementById("words-container");
const targetBox = document.getElementById("target-word");
const resultBox = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");
const playAudioBtn = document.getElementById("play-audio");

// 🔊 عربی/اردو آواز (TTS)
function speakName(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "ar-SA"; // عربی/اردو تلفظ
  window.speechSynthesis.speak(msg);
}

// نیا سوال لوڈ کرنا
function loadNewWord() {
  resultBox.textContent = "";
  wordsContainer.innerHTML = "";

  // Random اسم
  targetWord = prophetNames[Math.floor(Math.random() * prophetNames.length)];
  targetBox.textContent = targetWord;

  // Random Options
  let options = [targetWord];
  while (options.length < 6) {
    let randomName = prophetNames[Math.floor(Math.random() * prophetNames.length)];
    if (!options.includes(randomName)) {
      options.push(randomName);
    }
  }

  options.sort(() => Math.random() - 0.5);

  options.forEach(word => {
    const btn = document.createElement("button");
    btn.classList.add("word-btn");
    btn.textContent = word;
    btn.addEventListener("click", () => checkAnswer(word));
    wordsContainer.appendChild(btn);
  });

  // Random رنگ
  const colors = ["#222", "#004d40", "#3e2723", "#1a237e", "#311b92"];
  document.querySelector(".target-box").style.background =
    colors[Math.floor(Math.random() * colors.length)];
}

// جواب چیک کریں
function checkAnswer(selected) {
  if (selected === targetWord) {
    resultBox.textContent = "✅ درست جواب!";
    resultBox.style.color = "lightgreen";
  } else {
    resultBox.textContent = "❌ غلط، دوبارہ کوشش کریں۔";
    resultBox.style.color = "red";
  }
}

// 🎵 Speaker پر کلک
playAudioBtn.addEventListener("click", () => {
  speakName(targetWord);
});

// اگلا سوال
nextBtn.addEventListener("click", loadNewWord);

// Start
loadNewWord();
