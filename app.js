(() => {
'use strict';
const BANKS={
'周末日常':['会先替好奇心留个位置：也许去一个没去过的地方，路上再决定细节。','挑一件真正认同的小事去做，时间不必排满，心里要踏实。','想去有风、有光的地方走走，看看能不能遇见一点新鲜灵感。','不做宏大计划，找家顺眼的小店或一道好吃的，开心最要紧。','约大家把想做的事真正安排起来，别让周末只停在群聊里。','找个能让人放松的活动，有朋友想一起，我也愿意张罗。','陪信任的人过一个自在的下午，不用讲排场，聊得痛快就好。','给自己留出完整的空白，按心情散步、读书，暂时不赶时间。'],
'待人之心':['先听清对方具体卡在哪里，再和他一起找一个稳妥的下一步。','不急着劝，先确认自己的回应有没有违背真正相信的事。','试着懂对方没说出口的那部分，也会记住这次谈话的细节。','先让对方喘口气；有时陪他吃点东西、说点轻松的也有用。','把各方的话听完，再帮大家把问题和能做的事说清楚。','认真记下这件事，需要我出力时就按约定做到。','如果有人被落下，我会直接问他需不需要我站在旁边。','尊重对方，也尊重自己的边界；愿意陪伴，不必勉强自己包办。'],
'日常偏好':['会注意顺序和小细节，弄明白缘由之后，心里才踏实。','喜欢把认同的想法落实到生活，而不只是收藏几句漂亮话。','会被颜色、声音或一句话打动，想给这份感受留个位置。','偏爱有烟火气的小惊喜，一顿好吃的就能让普通日子回甘。','喜欢目标清楚、节奏利落的安排，做完一件事很有成就感。','欣赏坦荡真诚的人，也愿意为珍惜的人花时间和心力。','喜欢没有架子的相处；朋友有难，我更在意实际能帮什么。','安静、简单、有自主时间的日子，最能让我恢复精神。'],
'情绪一瞬':['先缓一缓，把发生了什么和自己担心什么分开看。','想清楚自己认可的原则，再决定要不要改变原来的判断。','先感受这一刻，或许能从意外里发现新的故事和可能。','提醒自己不必把每件事都想成结局，先给心情一点余地。','把能处理的部分先列出来，局面清楚后就不容易慌。','该承担的我会承担；做完眼前一步，再谈结果。','如果这件事伤到了谁，我会先确认那个人有没有得到照顾。','找一小段不被打扰的时间，把情绪放回自己心里慢慢理顺。'],
'处事之道':['先核对信息、理出轻重，再挑最有效的一步行动。','先问自己真正认可什么，然后让行动跟上这个答案。','愿意换个角度试试看，不把第一种做法当成唯一解。','抓住当下最能改善心情或局面的事，让事情先活起来。','把目标和分工讲清楚，必要时先做决定，再对结果负责。','不等所有人都开口；能解决的事先上手，遇到困难再求援。','留意规则有没有让人受委屈，需要时坦率指出并伸手相帮。','先判断这件事是否值得投入，再决定安静推进还是及时停下。']
};
const PROFILES=[
{id:'zhuge',name:'诸葛亮',title:'洞察全局的谋士',tags:'洞察全局 · 从容布局 · 有始有终',quote:'把复杂留给自己，把安心留给同行的人。',desc:'你的习惯，是先安静观察，再看见别人容易错过的线索。面对复杂问题，你愿意多想一步、提前准备，也珍惜团队里各人的长处。所谓谋略，不是凡事算计，而是让重要的人更安心地往前走。',strength:'想得深，也看得远；把周全变成可靠。',gentle:'不用每次都准备到万无一失。偶尔先走一步，也是一种本事。',easter:'队友还在看消息时，你已经悄悄想好接下来的三步。'},
{id:'wangyangming',name:'王阳明',title:'知行合一的行者',tags:'心有准绳 · 知行相照 · 清醒坚定',quote:'真正的答案，常从你愿意去做的那一步开始。',desc:'你重视自己的判断，也愿意把认定的事落实到日常里。不迷信好看的说法；一个念头若无法在行动里落地，就还不算想明白。你的坚定，不必喧哗，也能成为身边人的定心丸。',strength:'心里有清楚的尺，行动也能跟上。',gentle:'照顾别人的期待之前，先听听自己真正想要什么。',easter:'嘴上说“再看看”，心里其实一直有一条自己的底线。'},
{id:'libai',name:'李白',title:'不肯失去想象的诗人',tags:'自由炽热 · 想象丰沛 · 自有风骨',quote:'把寻常的日子，过成只属于自己的那一行诗。',desc:'你常从普通生活里捡起一点灵光：一句话、一场风、一种说不清的心情。想象力不是逃离现实，而是让现实不至于失去颜色。你的热爱一旦被点亮，连最小的事也有了故事。',strength:'感受力细腻，能把平淡照亮。',gentle:'兴致来时很美，给它一个温柔的收尾也很重要。',easter:'回家路上的一盏灯，都可能忽然成为一首诗的起点。'},
{id:'sushi',name:'苏轼',title:'把日子过出回甘的旷达者',tags:'豁达有趣 · 善于转念 · 珍惜此刻',quote:'风雨会过；眼下这一刻，也值得好好过。',desc:'你并非不在意得失，只是慢慢懂得，日子不能只用输赢来衡量。找到一点好吃的、好笑的、好看的，你就能把心从结里松开。你的乐观不轻飘；它来自愿意一次次回来生活。',strength:'有办法给情绪松绑，也会珍惜小确幸。',gentle:'擅长照亮别人时，别忘了也为自己留盏灯。',easter:'散步路上发现一家新店，好心情立刻可以续一杯。'},
{id:'qinshi',name:'秦始皇',title:'敢于定方向的开创者',tags:'目标清楚 · 果决开篇 · 喜欢破局',quote:'有些路，不是等出来的；是先选一个方向。',desc:'一件事越悬而未决，你越希望有人把重点摆上桌面。你不怕重新搭起规则，也能把零散资源拢成目标。开创不是逞强独行；当清晰与耐心同行，你的决定能让停滞的事重新启动。',strength:'需要破局时，敢于站出来定下第一步。',gentle:'方向由你看见，不代表所有路段都必须由你一个人走。',easter:'大家还在讨论要不要做，你已经想好第一步怎么开始。'},
{id:'yuefei',name:'岳飞',title:'记得承诺的实干者',tags:'行动果断 · 肩上有责 · 重诺守信',quote:'不必大声证明；肯把答应的事做好，就很有力量。',desc:'碰上急事时，你不太能只在一旁谈论。你想看到真实改变，也会为珍惜的人守好承诺。可靠并不只是勤快，而是在关键时刻不把自己相信的事轻易交出去。',strength:'遇事能行动，也愿意为承诺负责。',gentle:'负责并非每件事都由你扛。求助，也是一种成熟的行动。',easter:'朋友说“下次再约”的时候，你会认真记住那个下次。'},
{id:'zhujia',name:'朱家',title:'心有所守的汉初游侠',tags:'重诺知义 · 不慕虚名 · 温厚有界',quote:'真正的仗义，不必等来一声谢谢。',desc:'你的选择更像是把信义放在实际行动里：看见有人遇到难处，愿意尽力相助，却不一定要站到人群中央。此处借用《史记》所记汉初游侠朱家的故事作创意联想；测试并非对其完整历史性格的定论。',strength:'把真诚变成行动，也懂得不邀功。',gentle:'愿意相助很可贵；留意自己的界限，也同样重要。',easter:'帮完忙不声张，回家才想起自己还没吃饭。'},
{id:'taoyuanming',name:'陶渊明',title:'愿意给内心留白的隐者',tags:'内心自由 · 懂得取舍 · 清静自持',quote:'热闹之外，也有一条回到自己的路。',desc:'你知道安静不是无所作为，而是把注意力收回真正珍惜的事。与其为了一句称赞不停赶路，你宁愿慢一点、诚实一点。你的边界让自由有了形状，也让喜欢的东西能够长久留下。',strength:'分得清什么值得珍惜，什么可以放下。',gentle:'独处让你充电；需要的时候，也允许别人走近你。',easter:'周末最奢侈的事，是一整个早上都没有人催你。'}];
const QUESTIONS=[
['新朋友问：“你周末有什么安排？”你脑海里最先浮现的是……','周末日常'],
['一桌人点完饮料后，突然问你“还有什么想加的”，你会……','待人之心'],
['走路时看见一片意外好看的树影，你更可能……','日常偏好'],
['已经计划好的事情临时取消，闲出来的时间你会……','情绪一瞬'],
['一群人一起做事，却一直没人决定先做什么，你会……','处事之道'],
['你发现同伴被人误会，而对方当场没说话，你会……','待人之心'],
['你临时多出一件必须处理的事，最先做的通常是……','处事之道'],
['参加了一场很热闹的活动，回家后最想要的是……','日常偏好'],
['朋友说自己最近有点卡住，等你给建议，你会先……','待人之心'],
['有一天的工作特别琐碎，你习惯怎么让它顺起来？','处事之道'],
['路上忽然下雨，你没有带伞，这时的你会……','情绪一瞬'],
['刚认识的人聊起不熟悉的话题，你会……','待人之心'],
['买到一件很好用的小东西之后，你最可能……','日常偏好'],
['你很期待的计划突然遇到一点变数，第一反应是……','情绪一瞬'],
['朋友托付你一件重要的事，你心里最看重的是……','处事之道'],
['聊到最近大家都感兴趣的话题，你会……','待人之心'],
['一件事始终没有一个人站出来做决定，你会……','处事之道'],
['一群熟人开心地聊了一个晚上，散场后你会……','日常偏好'],
['刚接手一件陌生的新任务，你觉得最重要的是……','处事之道'],
['同伴比平时沉默许多，但没有主动说原因，你会……','待人之心'],
['走进一家小店，看到大家都在犹豫点什么，你会……','日常偏好'],
['原定今天完成的事情没有赶上，你对自己说的第一句话是……','情绪一瞬'],
['有人推荐你一本完全没看过的书或片子，你会……','日常偏好'],
['一位朋友向你提起他和另一个人的矛盾，你会……','待人之心'],
['时间不多、手头的事又不少，你通常先……','处事之道'],
['傍晚散步，突然想起一件很久以前的小事，你更像是……','情绪一瞬'],
['一个你欣赏的点子还没想好怎么开始，你会……','日常偏好'],
['认识的人碰上难处，你没有被直接拜托，还是会……','待人之心'],
['准备出发去一个不太熟悉的地方之前，你会……','处事之道'],
['有人说你这件事没处理好，你听见后会先……','情绪一瞬'],
['和新伙伴讨论怎么分工时，你会……','处事之道'],
['路边遇见一件小而美的事，你会……','日常偏好'],
['朋友们准备找个地方聚一聚，但还没人提议去哪，你会……','待人之心'],
['一件事情变成需要马上处理的状况时，你会……','处事之道'],
['在一场不太熟的聚会里，你感到不太自在时会……','日常偏好'],
['有人提出一种和你原来想法不同的意见，你会先……','情绪一瞬'],
['生活里遇上连续的小麻烦，你会……','情绪一瞬'],
['最近难得空出半天时间，你希望它怎么度过……','日常偏好'],
['你答应的一件事比预想的麻烦很多，这时你会……','处事之道'],
['一群人终于把一件共同的事做好了，你最开心的是……','待人之心']];
const LETTERS=['A','B','C','D'];
const screens={hero:document.querySelector('.hero'),intro:document.querySelector('.intro'),test:document.getElementById('test'),result:document.getElementById('result'),closing:document.getElementById('closing-note')};const $=id=>document.getElementById(id);const model={index:0,answers:[],busy:false};
const catFor=(q,choice)=>(q+choice*3)%8;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function show(view){const t=view==='test',r=view==='result';screens.hero.hidden=t||r;screens.intro.hidden=t||r;screens.test.hidden=!t;screens.result.hidden=!r;screens.closing.hidden=t;document.body.classList.toggle('is-testing',t);if(t||r)window.scrollTo({top:0,behavior:'smooth'})}
function begin(){model.index=0;model.answers=[];model.busy=false;show('test');renderQuestion()}
function renderQuestion(){const i=model.index,[text,domain]=QUESTIONS[i];const cards=shuffle(Array.from({length:4},(_,choice)=>{const cat=catFor(i,choice);return{cat,text:BANKS[domain][cat]}}));const area=$('question-area');area.replaceChildren();const kicker=document.createElement('p');kicker.className='question-kicker';kicker.textContent=domain+' · 第 '+String(i+1).padStart(2,'0')+' 题';const title=document.createElement('h2');title.className='question-title';title.id='question-title';title.textContent=text;const hint=document.createElement('p');hint.className='question-hint';hint.textContent='不必多想，选那个更像平时的你。';const list=document.createElement('div');list.className='answers';list.setAttribute('role','group');list.setAttribute('aria-labelledby','question-title');cards.forEach((item,index)=>{const b=document.createElement('button');b.className='answer-card';b.type='button';b.dataset.category=String(item.cat);b.setAttribute('aria-label',item.text+'，选项 '+LETTERS[index]);b.innerHTML='<span class="answer-key" aria-hidden="true">'+LETTERS[index]+'</span><span class="answer-text"></span><span class="answer-arrow" aria-hidden="true">›</span>';b.querySelector('.answer-text').textContent=item.text;b.addEventListener('click',()=>choose(item.cat));list.append(b)});area.append(kicker,title,hint,list);$('progress-fill').style.width=(i+1)/40*100+'%';$('progress-count').innerHTML='<strong>'+String(i+1).padStart(2,'0')+'</strong> / 40';$('back-button').disabled=i===0}
function choose(cat){if(model.busy)return;model.busy=true;model.answers.push(cat);if(model.index<39){model.index++;renderQuestion();model.busy=false}else finish()}
function goBack(){if(model.busy||model.index===0)return;model.index--;model.answers.pop();renderQuestion()}
function finish(){const counts=Array(8).fill(0);model.answers.forEach(x=>counts[x]++);const max=Math.max(...counts);const ties=counts.map((n,i)=>n===max?i:-1).filter(i=>i>=0);const lastSeen=counts.map((_,i)=>model.answers.lastIndexOf(i));const rank=(a,b)=>counts[b]-counts[a]||lastSeen[b]-lastSeen[a]||a-b;ties.sort(rank);const primary=ties[0];const secondary=counts.map((n,i)=>i).filter(i=>i!==primary).sort(rank)[0];const p=PROFILES[primary],s=PROFILES[secondary];$('result-kicker').textContent=p.title+' · 你的气质画像';$('result-match').textContent='你的 40 次选择中，有 '+counts[primary]+' 次落在这一画像方向。';$('result-name').textContent=p.name;$('result-tag').textContent=p.tags;$('result-quote').textContent=p.quote;$('result-desc').textContent=p.desc;$('result-strength').textContent=p.strength;$('result-gentle').textContent=p.gentle;$('result-easter').textContent='小小彩蛋 · '+p.easter;$('second-match').innerHTML='你的另一面也有一点 <strong></strong> 式的气息。';document.querySelector('#second-match strong').textContent=s.name+'（'+s.title+'）';$('result-card').dataset.primary=primary;$('result-card').dataset.secondary=secondary;$('result-card').dataset.count=counts[primary];show('result');model.busy=false}
function restart(){model.answers=[];model.index=0;model.busy=false;show('hero')}
let toastTimer;function toast(msg){const node=$('toast');node.textContent=msg;node.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),2500)}
function publicEntry(){return location.protocol==='https:'?new URL('./',location.href).href:''}
function shareText(withUrl=true){const p=PROFILES[Number($('result-card').dataset.primary)];return '我在「知·人」测出了 '+p.name+' 式的古人气质：'+p.title+'。不是前世，也不是定数，只是一场有趣的生活气质漫游。你会是哪一位？'+(withUrl&&publicEntry()?'\n'+publicEntry():'')}
function rounded(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function wrapText(c,text,x,y,max,lineHeight){let line='',lines=[];for(const char of text){const test=line+char;if(c.measureText(test).width>max&&line){lines.push(line);line=char}else line=test}if(line)lines.push(line);lines.forEach((s,i)=>c.fillText(s,x,y+i*lineHeight));return y+lines.length*lineHeight}
async function drawResult(){await document.fonts.ready;const p=PROFILES[Number($('result-card').dataset.primary)],s=PROFILES[Number($('result-card').dataset.secondary)];const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;const c=canvas.getContext('2d');c.fillStyle='#f8f6f0';c.fillRect(0,0,1080,1350);c.fillStyle='#f1efe7';c.fillRect(0,0,1080,300);c.beginPath();c.arc(835,99,57,0,Math.PI*2);c.fillStyle='#b87662';c.fill();c.beginPath();c.arc(835,99,68,0,Math.PI*2);c.strokeStyle='#a85e4e55';c.lineWidth=1;c.stroke();c.beginPath();c.moveTo(365,300);c.bezierCurveTo(425,190,476,122,549,121);c.bezierCurveTo(610,124,638,211,726,238);c.lineTo(842,300);c.fillStyle='#8393885c';c.fill();c.beginPath();c.moveTo(634,300);c.bezierCurveTo(677,244,703,194,717,150);c.bezierCurveTo(738,215,775,237,839,252);c.lineTo(963,300);c.fillStyle='#65786b';c.globalAlpha=.62;c.fill();c.globalAlpha=1;c.beginPath();c.moveTo(37,115);c.lineTo(139,115);c.moveTo(46,143);c.lineTo(185,143);c.moveTo(68,173);c.lineTo(149,173);c.strokeStyle='#89948655';c.lineWidth=2;c.stroke();c.fillStyle='#5c6d60';c.font='30px serif';c.fillText('山水有相逢',62,249);c.fillStyle='#f8f6f0';c.fillRect(0,296,1080,1054);c.strokeStyle='#e5e0d6';c.lineWidth=2;c.strokeRect(22,22,1036,1306);c.fillStyle='#b25c4d';c.strokeStyle='#b25c4d';c.lineWidth=2;c.strokeRect(70,347,37,37);c.font='22px serif';c.fillText('知',80,374);c.fillStyle='#72786d';c.font='22px sans-serif';c.fillText('知 · 人    /    你的古人气质画像',128,374);c.fillStyle='#a69f90';c.font='16px sans-serif';c.textAlign='right';c.fillText('PERSONAL PORTRAIT  ·  001',1006,374);c.textAlign='left';c.fillStyle='#9b7950';c.font='24px serif';c.fillText(p.title+'  ·  答题倾向',72,451);c.fillStyle='#2c4235';c.font='66px MaShanZheng,"Songti SC",serif';c.fillText(p.name,67,546);c.fillStyle='#68766a';c.font='22px serif';c.fillText(p.tags,72,584);c.fillStyle='#8a8475';c.font='19px serif';c.fillText('本次匹配 · '+$('result-card').dataset.count+' / 40 次选择落在此画像方向',72,616);rounded(c,72,640,936,94,3);c.fillStyle='#f0eee7';c.fill();c.fillStyle='#b16a56';c.font='57px Georgia,serif';c.fillText('“',90,699);c.fillStyle='#536153';c.font='28px MaShanZheng,serif';wrapText(c,p.quote,145,695,813,44);c.fillStyle='#a39376';c.font='21px serif';c.fillText('心 象 小 笺',72,808);c.strokeStyle='#e7e3d9';c.lineWidth=1;c.beginPath();c.moveTo(183,786);c.lineTo(1006,786);c.stroke();c.fillStyle='#62685e';c.font='23px serif';wrapText(c,p.desc,72,837,926,42);c.fillStyle='#9b7950';c.font='19px serif';c.fillText('小小彩蛋  ·  '+p.easter,73,956);rounded(c,72,988,453,115,3);c.fillStyle='#f3f2ec';c.fill();rounded(c,541,988,467,115,3);c.fill();c.fillStyle='#948d7e';c.font='18px sans-serif';c.fillText('你不声张的优势',91,1013);c.fillText('一条温柔的提醒',561,1013);c.fillStyle='#4b5d4d';c.font='20px serif';wrapText(c,p.strength,91,1052,416,32);wrapText(c,p.gentle,561,1052,426,32);rounded(c,72,1126,936,67,2);c.fillStyle='#e9ede6';c.fill();c.fillStyle='#667365';c.font='19px serif';c.fillText('另一面  ·  '+s.name+' 式的气息',94,1167);c.fillStyle='#536858';c.font='27px MaShanZheng,serif';c.textAlign='right';c.fillText('知 · 人',991,1173);c.textAlign='left';c.strokeStyle='#e6e1d7';c.beginPath();c.moveTo(72,1231);c.lineTo(1008,1231);c.stroke();c.fillStyle='#999589';c.font='17px sans-serif';c.fillText('40 道日常选择  ·  仅作轻松自我探索，不是心理诊断',73,1274);c.textAlign='right';c.fillText('不是前世，亦非定数。',1008,1274);return new Promise(resolve=>canvas.toBlob(resolve,'image/png'))}
async function downloadCard(){try{const blob=await drawResult();if(!blob)throw Error('PNG export failed');const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='知人-'+PROFILES[Number($('result-card').dataset.primary)].name+'-气质结果.png';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1200);toast('结果卡已保存。也可以发给朋友，聊聊你们像不像。')}catch(e){console.error(e);toast('暂时无法生成图片，请尝试截图保存结果。')}}
async function copyText(){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(shareText())}else{const area=document.createElement('textarea');area.value=shareText();area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();if(!ok)throw Error('clipboard unavailable')}toast('分享文案已复制，去和朋友分享吧。')}catch(e){toast('浏览器未允许复制；长按结果文字也可以分享。')}}
async function nativeShare(){if(!navigator.share){await copyText();return}try{const blob=await drawResult();const file=new File([blob],'知人-'+PROFILES[Number($('result-card').dataset.primary)].name+'-气质结果.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]}))await navigator.share({title:'知·人｜我的古人气质',text:shareText(),files:[file]});else await navigator.share({title:'知·人｜我的古人气质',text:shareText(false),...(publicEntry()?{url:publicEntry()}:{})})}catch(e){if(e.name!=='AbortError')toast('暂时无法打开分享面板；可下载图片后分享。')}}
$('begin-button').addEventListener('click',begin);$('back-button').addEventListener('click',goBack);$('exit-button').addEventListener('click',()=>{if(window.confirm('要先暂停这场漫游吗？目前的作答会结束。'))restart()});$('result-back').addEventListener('click',()=>{model.answers=model.answers.slice(0,39);model.index=39;show('test');renderQuestion()});$('result-restart').addEventListener('click',restart);$('result-restart-top').addEventListener('click',restart);$('share-button').addEventListener('click',downloadCard);$('copy-button').addEventListener('click',copyText);$('native-share-button').addEventListener('click',nativeShare);
document.addEventListener('keydown',e=>{if(screens.test.hidden||model.busy)return;if(e.key==='Backspace'||e.key==='ArrowLeft'){if(model.index>0){e.preventDefault();goBack()}}const n=Number(e.key);if(n>=1&&n<=4){const b=$('question-area').querySelectorAll('.answer-card');if(b[n-1])b[n-1].click()}});
console.assert(QUESTIONS.length===40,'Expected exactly 40 questions');console.assert(PROFILES.length===8,'Expected exactly 8 profiles');console.assert(QUESTIONS.every((_,i)=>[0,1,2,3].map(j=>catFor(i,j)).every((n,k,a)=>a.indexOf(n)===k)),'Four distinct profiles per question');console.assert(QUESTIONS.every(q=>BANKS[q[1]]?.length===8),'Each question domain must have eight aligned options');console.assert(!PROFILES.some(p=>p.name==='鲁智深'),'Only historical people in this test');
})();


