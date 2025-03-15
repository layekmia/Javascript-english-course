// Select All element;
const navLinks = document.querySelectorAll('.nav__link');
const lessonCardContainer = document.getElementById('lessonCardContainer');
const lessonBtnContainer = document.getElementById('lessonBtnContainer');
const modal = document.getElementById('modal');
const modalCloseBtn = document.getElementById('modalClose');


// * scroll event
navLinks.forEach(link =>{
   link.addEventListener('click',function(e){
    e.preventDefault();
    const scrollEl = document.querySelector(this.getAttribute('href'));
    scrollEl.scrollIntoView({behavior: 'smooth'})
   })
});

//* show lesson categroy ;

const renderLessonsCategroy = function(data){
    data.forEach((dt) => {
        const html = `
        <button id="${dt.id}" data-level="${dt.level_no}" class="lesson group text-xs font-semibold rounded-lg border border-primaryClr px-5 py-2.5     flex gap-1 text-primaryClr items-center">
              <i class="fa-solid fa-book-open"></i>
            <span>Lesson -${dt.level_no}</span>
        </button>
        `
    lessonBtnContainer.insertAdjacentHTML('beforeend', html)
    })
}
// renderLessonsCategroy();
async function categoryRequest() {
    try{
        const response = await fetch(`https://openapi.programming-hero.com/api/levels/all`);
        if(!response.ok) throw new Error(`Data fethc to failed`);
        const {data} = await response.json();
        renderLessonsCategroy(data)
    }catch(err){
        console.error(`Error: ${err.message}`)
    }
}
categoryRequest();

// * show lesson

const renderLessons = function(lessons){
    lessonCardContainer.innerHTML = '';
    if(lessons.length === 0) {
        lessonCardContainer.insertAdjacentHTML('beforeend', `
             <div class="col-span-full h-[160px]  flex items-center justify-center flex-col gap-2">
                <img src="./src/assets/alert-error.png" alt="">
                <h3 class="text-sm text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
                <h2 class="text-3xl font-medium">নেক্সট Lesson এ যান</h2>
              </div>
            `);
        return;
    }

    lessons.forEach(lesson => {
        const html = `
        <div class="p-5 bg-white  flex items-center flex-col  gap-5 rounded-2xl">
            <div class="text-center">
              <h3 class="text-3xl font-bold">${lesson.word}</h3>
              <p class="my-5 text-lg font-medium">Meaning /Pronounciation</p>
              <span class="font-semibold text-3xl text-[#18181B] opacity-80">"${lesson.meaning? lesson.meaning : 'Not avalable'} / ${lesson.pronunciation? lesson.pronunciation: 'Not avalable'}"</span>
            </div>
            <div class="w-full  flex justify-between mt-auto mb-5">
              <button data-id="${lesson.id}" class="details w-12 h-12 bg-[#1A91FF1A] rounded-xl flex items-center justify-center"><i class="fa-solid fa-circle-info text-xl"></i></button>
              <button data-word="${lesson.word}" class="volume w-12 h-12 bg-[#1A91FF1A] rounded-xl flex items-center justify-center"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div> 
        `
        lessonCardContainer.insertAdjacentHTML('beforeend', html);
    })
}

async function getLesson(level) {
    try{
        const response = await fetch(`https://openapi.programming-hero.com/api/level/${level}`);
        const {data} = await response.json();
        renderLessons(data)
        console.log(data);
    }catch(err) {
        console.log(`Error: ${err.message}`)
    }
};

lessonBtnContainer.addEventListener('click', function(e){
    const target = e.target.closest('.lesson');
    document.querySelectorAll('.lesson').forEach(btn => btn.classList.remove('bg-primaryClr', 'text-white'));
    target.classList.add('bg-primaryClr', 'text-white');
    getLesson(target.dataset.level);
})

//* Word pronounce function;
function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US'; 
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => voice.name.includes("Female") || voice.gender === "female");
    if (femaleVoice) {
        utterance.voice = femaleVoice;
    } else {
        utterance.voice = voices.find(voice => voice.lang.startsWith("en")) || null;
    }
    window.speechSynthesis.speak(utterance);
}

lessonCardContainer.addEventListener('click',function(e){
    if(targetVolume = e.target.closest('.volume')){
        pronounceWord(targetVolume.dataset.word)
    }
})

//* modal functionality
const renderModalContent = function(){

}

async function getDetails(word) {
    try{    
        
    }catch(err) {console.log(`Error: ${err.message}`)};
}


const modalOpen = function(){
    modal.classList.add('opacity-100');
    modal.classList.remove('opacity-0');
    modal.classList.remove('invisible');
}
const modalClose = function(){
    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0')
    setTimeout(()=> {
        modal.classList.add('invisible')
    }, 500)
}

lessonCardContainer.addEventListener('click',function(e){
    if(targetVolume = e.target.closest('.details')){
       modalOpen();
    }
})

modalCloseBtn.addEventListener('click', modalClose);
modal.addEventListener('click', function(e){
    e.target.closest('.modal-content') || modalClose();
})