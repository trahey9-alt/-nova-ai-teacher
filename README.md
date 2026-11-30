
<!DOCTYPE html>
<html lang="km">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>NOVA AI TEACHER</title>
<style>
*{box-sizing:border-box}
body{
 margin:0;background:#071225;color:white;
 font-family:Arial,sans-serif;
 min-height:100vh;
}
header{
 padding:18px;background:#102440;
 display:flex;justify-content:space-between;
 align-items:center;border-bottom:1px solid #29415f;
}
.logo{font-size:21px;font-weight:bold;color:#55d9f5}
.status{font-size:12px;color:#55e0a0}
main{max-width:850px;margin:auto;padding:20px}
.hero{text-align:center;padding:30px 10px}
.hero h1{font-size:30px}
.hero span{color:#55d9f5}
.hero p{color:#a9bad2;line-height:1.7}
.languages{display:flex;justify-content:center;gap:8px}
.languages button,.suggest button{
 background:#142b49;color:white;border:1px solid #315274;
 padding:10px;border-radius:10px;cursor:pointer;
}
.languages button.active{background:#176b91}
.chat{
 background:#0c1c34;border:1px solid #29415f;
 border-radius:17px;overflow:hidden;
}
.chat-head{padding:15px;border-bottom:1px solid #29415f}
#messages{
 height:400px;overflow-y:auto;padding:16px;
 display:flex;flex-direction:column;gap:14px;
}
.message{
 max-width:90%;padding:13px;
 border-radius:13px;line-height:1.7;
 white-space:pre-wrap;overflow-wrap:anywhere;
}
.user{align-self:flex-end;background:#214b77}
.ai{align-self:flex-start;background:#142b49}
.suggest{display:flex;gap:7px;overflow:auto;padding:10px}
.suggest button{white-space:nowrap;font-size:12px}
.input-area{padding:12px;border-top:1px solid #29415f}
.input-row{display:flex;gap:8px}
textarea{
 flex:1;min-height:48px;max-height:120px;
 resize:vertical;background:#071225;color:white;
 border:1px solid #315274;border-radius:10px;
 padding:12px;font-size:15px;outline:none;
}
#send{
 width:55px;border:0;border-radius:10px;
 background:#55d9f5;color:#071225;
 font-size:20px;font-weight:bold;
}
.note{text-align:center;color:#7f96b4;font-size:11px;padding:12px}
footer{text-align:center;color:#7189a8;padding:20px;font-size:12px}
</style>
</head>
<body>
<header>
 <div>
  <div class="logo">✦ NOVA AI TEACHER</div>
  <small>UNIVERSITY EDITION</small>
 </div>
 <div class="status">● ONLINE</div>
</header>

<main>
 <section class="hero">
  <h1>Your Personal <span>AI Teacher</span></h1>
  <p>ជំនួយការសិក្សាឆ្លាតវៃ សម្រាប់និស្សិតសាកលវិទ្យាល័យ។ សួរបាន ៣ ភាសា។</p>
  <div class="languages">
   <button class="active" onclick="setLang('Khmer',this)">ខ្មែរ</button>
   <button onclick="setLang('English',this)">English</button>
   <button onclick="setLang('Chinese',this)">中文</button>
  </div>
 </section>

 <section class="chat">
  <div class="chat-head">🤖 NOVA Tutor — Ready to teach</div>
  <div id="messages">
   <div class="message ai">
    សួស្តី! ខ្ញុំជា NOVA AI TEACHER។
    ខ្ញុំអាចជួយអ្នករៀន គណិតវិទ្យា IT Business English និងភាសាចិន។
    តើអ្នកចង់រៀនអ្វីថ្ងៃនេះ?
   </div>
  </div>
  <div class="suggest">
   <button onclick="quick('ពន្យល់អំពី AI')">មេរៀន AI</button>
   <button onclick="quick('Teach me university mathematics')">Mathematics</button>
   <button onclick="quick('Explain business management')">Business</button>
   <button onclick="quick('教我中文语法')">Chinese</button>
  </div>
  <div class="input-area">
   <div class="input-row">
    <textarea id="question" placeholder="សរសេរសំណួរមេរៀន..."></textarea>
    <button id="send" onclick="sendMessage()">➤</button>
   </div>
   <div class="note">NOVA AI • Khmer • English • 中文</div>
  </div>
 </section>
</main>

<footer>© 2026 NOVA AI TEACHER</footer>

<script>
let language="Khmer";
let history=[];

function setLang(lang,btn){
 language=lang;
 document.querySelectorAll('.languages button')
 .forEach(b=>b.classList.remove('active'));
 btn.classList.add('active');
}

function addMessage(text,type){
 const box=document.getElementById('messages');
 const div=document.createElement('div');
 div.className='message '+type;
 div.textContent=text;
 box.appendChild(div);
 box.scrollTop=box.scrollHeight;
 return div;
}

function quick(text){
 document.getElementById('question').value=text;
 sendMessage();
}

async function sendMessage(){
 const input=document.getElementById('question');
 const btn=document.getElementById('send');
 const text=input.value.trim();
 if(!text||btn.disabled)return;

 input.value='';
 addMessage(text,'user');
 const loading=addMessage('NOVA កំពុងគិត...','ai');
 btn.disabled=true;

 try{
  const response=await fetch('/api/chat',{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({
    message:text,
    language:language,
    history:history.slice(-12)
   })
  });

  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'API Error');

  loading.textContent=data.answer;
  history.push(
   {role:'user',content:text},
   {role:'assistant',content:data.answer}
  );
 }catch(error){
  loading.textContent='មានបញ្ហា៖ '+error.message;
 }
 btn.disabled=false;
 input.focus();
}
</script>
</body>
</html>
