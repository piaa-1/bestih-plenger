function openLetter() {
  document.querySelector('.envelope').style.display = 'none';
  document.getElementById('letter').style.display = 'block';
  startTyping();
}

/* ISI SURAT */
const text = `haii teman teman acuu 

sebelumnya aku mau berterimakasi sama kalian uda nemenin aku selama hampir 1 tahun selama aku sekolah di wh, aku bersyukur banget ketemu dan berteman sama kalian, kalian orang yang selalu paham tentang aku, dari sekian orang yang selalu ngejek aku gajelas. 

aku seneng banget kalian sampai sekarang masi bisa diajak ngobrol, ketawa, dan bercanda layaknya teman, aku juga ga pengen kedepannya kita berantem terkait hal kecil dan jadinya pisah. 

aku minta maaf kalo kalian masi harus ngadepin sifatku yang egois dan childish, kalian masih harus ngalah tentang apa yang udah aku lakuin, aku makasi banget kalian udah berani dan minggirin sifat ego kalian buat baikan sama aku pas kita bertengkar, terutama temen sebangku ku, jihan. selebihnya untuk chelzy dan ina aku juga makasii banget💞

sampai kelas 12 nanti, dan seterusnya semoga kita tetap sama dan tidak pernah asing yaa! AKU SAYANG SAYANG BGT SAMA KALIANN, JANGAN LUPAIN AKU PLIS PAS KALIAN LAGI SAMA TEMEN YG LAIN, AKU CEMBURUAN💔💔

kurang lebihnya udah aku sampein, aku buat website ini khusus buat kalian bertiga, Jihan, Chelzy dan Ina. aku selalu sayang sama kalian, ilysm guys!💞`;

/* TYPEWRITER */
let index = 0;

function startTyping() {
  const el = document.getElementById("typingText");

  function type() {
    if (index < text.length) {
      el.innerHTML += text.charAt(index);
      index++;
      setTimeout(type, 40);
    }
  }

  type();
}

/* HUJAN EMOJI */
function createEmoji() {
  const emojiList = ['💖','🧸','💕','💗'];
  const emoji = document.createElement('div');
  emoji.classList.add('emoji');
  emoji.innerText = emojiList[Math.floor(Math.random()*emojiList.length)];

  emoji.style.left = Math.random() * window.innerWidth + 'px';
  emoji.style.animationDuration = (3 + Math.random()*5) + 's';

  document.body.appendChild(emoji);

  setTimeout(() => {
    emoji.remove();
  }, 8000);
}

setInterval(createEmoji, 300);