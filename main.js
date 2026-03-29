import './style.css';

const menus = [
  { name: "ข้าวกะเพราหมูสับไข่ดาว", caption: "สิ้นคิดแต่ไม่เคยสิ้นใจ", image: "/images/krapao.png", emoji: "🍛" },
  { name: "ข้าวผัดหมู/กุ้ง", caption: "เรียบง่าย แต่อิ่มชัวร์", image: "/images/khaopad.png", emoji: "🍚" },
  { name: "ข้าวมันไก่", caption: "เอาเนื้อน่อง ไม่หนัง!", image: "/images/khaomangai.png", emoji: "🍗" },
  { name: "ข้าวหมูแดงหมูกรอบ", caption: "กรอบยันฟัน", image: "/images/mookrob.png", emoji: "🐷" },
  { name: "ผัดไทยกุ้งสด", caption: "เส้นจันท์เหนียวนุ่ม", image: "/images/padthai.png", emoji: "🦐" },
  { name: "ก๋วยเตี๋ยวเรือ", caption: "เลือดข้นๆ แคบหมูจุกๆ", image: "/images/boatnoodle.png", emoji: "🍜" },
  { name: "ส้มตำไก่ย่างข้าวเหนียว", caption: "แซ่บอีหลีเด้อ", image: "/images/somtum.png", emoji: "🥗" },
  { name: "ข้าวขาหมู", caption: "สายมัน สายอ้วน เชิญทางนี้", image: "/images/khamoo.png", emoji: "🍖" },
  { name: "ข้าวไข่เจียวหมูสับ", caption: "เมนูวันสิ้นเดือน", image: "/images/kaijeaw.png", emoji: "🍳" },
  { name: "ผัดซีอิ๊วหมู", caption: "เส้นใหญ่ไหม้กระทะหน่อยๆ", image: "/images/padseeew.png", emoji: "🍝" },
  { name: "ราดหน้าหมูหมัก", caption: "หนืดกำลังดี นุ่มกำลังโดน", image: "/images/radna.png", emoji: "🥘" },
  { name: "ข้าวยำไก่แซ่บ", caption: "เผ็ดเปรี้ยวลงตัว", image: "/images/yumgaizaap.png", emoji: "🌶️" },
  { name: "ข้าวหมกไก่", caption: "หอมเครื่องเทศทะลุจอ", image: "/images/mokgai.png", emoji: "🍗" },
  { name: "สุกี้แห้ง/น้ำ", caption: "คลีนๆ (มั้ง)", image: "/images/suki.png", emoji: "🍲" },
  { name: "ก๋วยเตี๋ยวต้มยำ", caption: "มะนาวแท้ต้องมา", image: "/images/tomyumnoodle.png", emoji: "🍜" },
  { name: "ข้าวหน้าเป็ด", caption: "หนังกรอบ เนื้อนุ่ม", image: "/images/duckrice.png", emoji: "🦆" },
  { name: "ข้าวผัดพริกแกงหมูกรอบ", caption: "เผ็ดร้อนถึงใจ", image: "/images/prikgaeng.png", emoji: "🍲" },
  { name: "ข้าวหมูกระเทียมพริกไทย", caption: "หอมกระเทียมเจียว", image: "/images/kratiem.png", emoji: "🧄" },
  { name: "ต้มเลือดหมูจิงจูฉ่าย", caption: "ซดน้ำซุปร้อนๆ ชื่นใจ", image: "/images/tomleudmoo.png", emoji: "🥣" },
  { name: "ยำมาม่า", caption: "เมนูแซ่บช่วงสิ้นเดือน", image: "/images/yummama.png", emoji: "🍜" },
  { name: "กะเพราเป็ดย่าง", caption: "ยกระดับความหรูหรา", image: "/images/krapaoduck.png", emoji: "🦆" },
  { name: "ข้าวผัดต้มยำ", caption: "เปรี้ยวเผ็ดในคำเดียว", image: "/images/khaopadtomyum.png", emoji: "🌶️" },
  { name: "ข้าวแกงเขียวหวานไก่", caption: "หอมกะทิสุดๆ", image: "/images/greencurry.png", emoji: "🍛" },
  { name: "มาม่าผัดขี้เมา", caption: "เผ็ดซี๊ดซ๊าดตาสว่าง", image: "/images/mamakeemao.png", emoji: "🍝" },
  { name: "ก๋วยจั๊บญวน", caption: "เส้นเหนียวนุ่ม หมูยอจัดเต็ม", image: "/images/kuayjub.png", emoji: "🍜" },
  { name: "ก๋วยเตี๋ยวเย็นตาโฟ", caption: "ซอสแดงเตะตา", image: "/images/yentafo.png", emoji: "🦑" },
  { name: "ข้าวคะน้าหมูกรอบ", caption: "ผักนิด อ้วนหน่อย", image: "/images/kanamookrob.png", emoji: "🥬" },
  { name: "กะเพราเนื้อสับไข่แดงเค็ม", caption: "ที่สุดของความนัว", image: "/images/krapao_beef.png", emoji: "🥩" },
  { name: "ข้าวผัดแหนม", caption: "เปรี้ยวๆ มันๆ อร่อยเว่อร์", image: "/images/naemrice.png", emoji: "🍚" },
  { name: "ก๋วยเตี๋ยวเป็ด", caption: "น้ำซุปพะโล้หอมๆ", image: "/images/ducknoodle.png", emoji: "🍜" }
];

const randomBtn = document.getElementById('random-btn');
const foodDisplayEl = document.getElementById('food-display');

// Store the audio in a variable, though we don't have the file yet, we can omit audio or mock it.
// Let's implement visual only for now as requested.

randomBtn.addEventListener('click', () => {
  if(randomBtn.disabled) return;
  randomBtn.disabled = true;
  randomBtn.textContent = 'กำลังสุ่ม... ⏳';
  
  let counter = 0;
  const maxSpins = 25; // number of times it spins
  let spinIntervalTime = 50; 
  
  foodDisplayEl.classList.add('shaking');
  foodDisplayEl.classList.remove('pop-in');

  const spin = () => {
    const randomMenu = menus[Math.floor(Math.random() * menus.length)];
    updateDisplay(randomMenu, true);
    
    counter++;
    if (counter >= maxSpins) {
      // Final selection
      const finalMenu = menus[Math.floor(Math.random() * menus.length)];
      
      foodDisplayEl.classList.remove('shaking');
      void foodDisplayEl.offsetWidth; // Trigger reflow
      foodDisplayEl.classList.add('pop-in');
      
      updateDisplay(finalMenu, false);
      randomBtn.disabled = false;
      randomBtn.textContent = 'สุ่มเมนูอีกรอบ! 🎲';
    } else {
      // progressively slow down
      spinIntervalTime += 5;
      setTimeout(spin, spinIntervalTime);
    }
  };
  
  setTimeout(spin, spinIntervalTime);
});

function updateDisplay(menu, isSpinning) {
  let imageHTML = '';
  
  if (menu.image && !isSpinning) {
    // During final render, if image exists, show image
    imageHTML = `<div class="food-image"><img src="${menu.image}" alt="${menu.name}"></div>`;
  } else {
    // Show emoji during spin or if no image
    imageHTML = `<div class="food-image-placeholder"><span class="placeholder-emoji">${menu.emoji}</span></div>`;
  }
  
  foodDisplayEl.innerHTML = `
    ${imageHTML}
    <h2 id="food-name" class="food-name">${menu.name}</h2>
    <p id="food-caption" class="food-caption">${isSpinning ? '...' : menu.caption}</p>
  `;
}
