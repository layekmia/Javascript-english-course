// Select All element;
const navUl = document.getElementById('nav__links');
const navLinks = document.querySelectorAll(".nav__link");
const lessonCardContainer = document.getElementById("lessonCardContainer");
const lessonBtnContainer = document.getElementById("lessonBtnContainer");
const modal = document.getElementById("modal");
const header = document.getElementById("header");
const heroSection = document.getElementById("Hero-seciton");
const section1 = document.getElementById("section--1");
const section2 = document.getElementById("section--2");
const logo = document.querySelector(".logo");
const loading = document.querySelector(".loading");

const inputUsername = document.getElementById("inputUsername");
const inputUserPin = document.getElementById("inputPin");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logout");


//*  initial state
const init = function () {
  heroSection.classList.remove("hidden");
  section1.classList.add("hidden");
  section2.classList.add("hidden");
  header.classList.add("hidden");
};

// init();

// * sticky navigation;
window.addEventListener("scroll", function (e) {
  if (this.window.scrollY > 120) header.classList.add("sticky");
  else header.classList.remove("sticky");
});
// * scroll event
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const scrollEl = document.querySelector(this.getAttribute("href"));
    scrollEl.scrollIntoView({ behavior: "smooth" });
  });
});
logo.addEventListener("click", function (e) {
  heroSection.scrollIntoView({ behavior: "smooth" });
});

//* show lesson categroy ;

const renderLessonsCategroy = function (data) {
  data.forEach((dt) => {
    const html = `
        <button id="${dt.id}" data-level="${dt.level_no}" class="lesson group text-xs font-semibold rounded-lg border border-primaryClr px-5 py-2.5     flex gap-1 text-primaryClr items-center">
              <i class="fa-solid fa-book-open"></i>
            <span>Lesson -${dt.level_no}</span>
        </button>
        `;
    lessonBtnContainer.insertAdjacentHTML("beforeend", html);
  });
};
// renderLessonsCategroy();
async function categoryRequest() {
  try {
    const response = await fetch(
      `https://openapi.programming-hero.com/api/levels/all`
    );
    if (!response.ok) throw new Error(`Data fethc to failed`);
    const { data } = await response.json();
    renderLessonsCategroy(data);
  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
}
categoryRequest();

// * show lesson

const renderLessons = function (lessons) {
  lessonCardContainer.innerHTML = "";
  if (lessons.length === 0) {
    lessonCardContainer.insertAdjacentHTML(
      "beforeend",
      `
             <div class="col-span-full h-[160px]  flex items-center justify-center flex-col gap-2">
                <img src="./src/assets/alert-error.png" alt="">
                <h3 class="text-sm text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
                <h2 class="text-3xl font-medium">নেক্সট Lesson এ যান</h2>
              </div>
            `
    );
    return;
  }

  lessons.forEach((lesson) => {
    const html = `
        <div class="p-5 bg-white  flex items-center flex-col  gap-5 rounded-2xl">
            <div class="text-center">
              <h3 class="text-3xl font-bold">${lesson.word}</h3>
              <p class="my-5 text-lg font-medium">Meaning /Pronounciation</p>
              <span class="font-semibold text-3xl text-[#18181B] opacity-80">"${
                lesson.meaning ? lesson.meaning : "অর্থ পাওয়া যায়নি"
              } / ${
      lesson.pronunciation ? lesson.pronunciation : "পাওয়া যায়নি"
    }"</span>
            </div>
            <div class="w-full  flex justify-between mt-auto mb-5">
              <button data-id="${
                lesson.id
              }" class="details w-12 h-12 bg-[#1A91FF1A] rounded-xl flex items-center justify-center"><i class="fa-solid fa-circle-info text-xl"></i></button>
              <button data-word="${
                lesson.word
              }" class="volume w-12 h-12 bg-[#1A91FF1A] rounded-xl flex items-center justify-center"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div> 
        `;
    lessonCardContainer.insertAdjacentHTML("beforeend", html);
  });
};

async function getLesson(level) {
  lessonCardContainer.innerHTML = "";
  lessonCardContainer.insertAdjacentHTML(
    "beforeend",
    `<span class="loading loading-spinner loading-xl col-span-full mx-auto h-[200px]"></span>`
  );

  try {
    const response = await fetch(
      `https://openapi.programming-hero.com/api/level/${level}`
    );
    const { data } = await response.json();
    setTimeout(() => {
      renderLessons(data);
    }, 300);
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
}

lessonBtnContainer.addEventListener("click", function (e) {
  const target = e.target.closest(".lesson");
  document
    .querySelectorAll(".lesson")
    .forEach((btn) => btn.classList.remove("bg-primaryClr", "text-white"));
  target.classList.add("bg-primaryClr", "text-white");
  getLesson(target.dataset.level);
});

//* Word pronounce function;
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

lessonCardContainer.addEventListener("click", function (e) {
  const targetEl = e.target.closest(".volume");
  if (targetEl && targetEl.dataset.word) {
    pronounceWord(targetEl.dataset.word);
  }
});

//* modal functionality
const renderModalContent = function (data) {
  modal.innerHTML = "";
  console.log(data.synonyms);
  const html = `
    <div class="p-5 bg-white w-[90%] lg:w-[40%]  rounded-lg modal-content">
        <div class="p-6 border-2 border-[rgb(237,_247,_255)] rounded-lg flex flex-col gap-6">
          <h2 class="text-3xl font-semibold">${
            data.word
          }  (<i class="fa-solid fa-microphone"></i> :${
    data.pronunciation
  })</h2>
          <div class="text-xl font-semibold">
            <h4 class="mb-2.5">Meaning</h4>
            <span>${
              data.meaning ? data.meaning : "অর্থ পাওয়া যায়নি 😭"
            }</span>
          </div>
          <div class="text-xl font-semibold">
            <h4 class="mb-2.5">Example</h4>
            <span class="font-normal">${
              data.sentence ? data.sentence : "Not Found"
            }</span>
          </div>
          <div>
            <h4 class="mb-2">সমার্থক শব্দ গুলো</h4>
            <div class="flex items-center gap-3 flex-wrap">
            ${
              data.synonyms.length !== 0
                ? data.synonyms
                    .map((word) => {
                      return `<button class="py-[6px] px-5 bg-[#EDF7FF] border border-[rgb(215,228,239)] rounded-md text-lg">${word}</button>`;
                    })
                    .join(" ")
                : ""
            }
            </div>
          </div>
        </div>
        <button id="modalClose" class="py-[6px] px-5 bg-primary rounded-lg text-lg font-medium text-white mt-6">Complete</button>
    </div>
    `;
  modal.insertAdjacentHTML("beforeend", html);
};

async function getDetails(idNum) {
  try {
    const response = await fetch(
      `https://openapi.programming-hero.com/api/word/${idNum}`
    );
    if (!response.ok) throw new Error(`Api fetch to faild ${response.status}`);
    const { data } = await response.json();
    renderModalContent(data);
  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
}

const modalOpen = function () {
  modal.classList.add("opacity-100");
  modal.classList.remove("opacity-0");
  modal.classList.remove("invisible");
};
const modalClose = function () {
  modal.classList.remove("opacity-100");
  modal.classList.add("opacity-0");
  setTimeout(() => {
    modal.classList.add("invisible");
  }, 500);
};

lessonCardContainer.addEventListener("click", function (e) {
  const targetEl = e.target.closest(".details");
  if (targetEl && targetEl.dataset.id) {
    getDetails(targetEl.dataset.id);
    modalOpen();
  }
});

modal.addEventListener("click", function (e) {
  if (e.target.id === "modalClose") modalClose();
});

modal.addEventListener("click", function (e) {
  e.target.closest(".modal-content") || modalClose();
});

//* Login functinality implementation;
const sweetAlert = function(){
    Swal.fire({
        title: "অভিনন্দন ",
        text: "চলুন আজ নতুন কিছু শেখা যাক",
        icon: "success"
      });
}

const loginFunc = function (e) {
  e.preventDefault();
  const userName = inputUsername.value;
  const userPin = Number(inputUserPin.value);

  if (userName === "") {
    alert("Please Enter your first Name");
  } else if (isNaN(userPin) || userPin !== 123456) {
    alert("wrong password . Contanct admin to get your Login pin");
  } else {
    sweetAlert();
    heroSection.classList.add("hidden");
    header.classList.remove("hidden");
    section1.classList.remove("hidden");
    section2.classList.remove("hidden");
  }
};
logoutBtn.addEventListener("click", init);
loginBtn.addEventListener("click", loginFunc);

//* Responsive functionality;

document.getElementById('mobileBtn').addEventListener('click', function(e){
  navUl.classList.toggle('hidden')
  setTimeout(()=>{
    navUl.classList.toggle('translate-x-0')
    navUl.classList.toggle('translate-x-[110%]');
  }, 100)
})
