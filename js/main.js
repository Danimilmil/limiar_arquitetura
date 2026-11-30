(function(){
var IMG={
 house:'images/casa-vao.jpg',
 pavilion:'images/pavilhao.jpg',
 gallery:'images/galeria.jpg',
 apt:'images/apto.jpg',
 school:'images/escola.jpg',
 hotel:'images/hotel.jpg'
};
function photo(k,alt){
 return '<img class="art" src="'+IMG[k]+'" alt="'+(alt||'')+'" loading="lazy" width="800" height="600">';
}
function plan(i){var v=i%3,w=['Sala','Cozinha','Quarto','Banho'];
 var s='<rect x="40" y="30" width="320" height="190" stroke-width="3"/>';
 if(v==0)s+='<path stroke-width="3" d="M200 30V140M40 140H360M280 140V220"/><text x="100" y="90">'+w[0]+'</text><text x="260" y="90">'+w[1]+'</text><text x="100" y="185">'+w[2]+'</text><text x="320" y="185">'+w[3]+'</text><path d="M200 140a26 26 0 0 1 26 -26M280 180a22 22 0 0 0 -22 -22"/>';
 if(v==1)s+='<path stroke-width="3" d="M150 30V220M150 120H360M260 120V220"/><text x="70" y="130">'+w[0]+'</text><text x="240" y="80">'+w[1]+'</text><text x="190" y="180">'+w[2]+'</text><text x="302" y="180">'+w[3]+'</text><path d="M150 150a24 24 0 0 0 24 -24M260 170a22 22 0 0 1 22 -22"/>';
 if(v==2)s+='<path stroke-width="3" d="M40 110H240M240 30V220M240 150H360"/><text x="100" y="75">'+w[0]+'</text><text x="100" y="170">'+w[1]+'</text><text x="280" y="95">'+w[2]+'</text><text x="285" y="190">'+w[3]+'</text><path d="M240 80a24 24 0 0 0 -24 24M240 190a22 22 0 0 1 22 -22"/>';
 s+='<path opacity=".6" d="M40 240H360M40 235V245M360 235V245"/><text x="190" y="238" style="stroke:none">planta esquemática</text><circle cx="378" cy="48" r="10"/><text x="374" y="52">N</text>';
 return '<svg class="art" viewBox="0 0 400 250" fill="none" stroke="currentColor" stroke-width="1.4" role="img" aria-label="Planta esquemática">'+s+'</svg>'}
var P=[
{n:'Casa do Vão',c:'Residencial',l:'Serra da Cantareira, SP',y:2025,a:'420 m²',k:'house',q:'Uma casa que respira com a luz da tarde.',t:'Dois volumes deslocados criam um vão generoso voltado ao poente. O balanço do pavimento superior sombreia a varanda no verão e deixa o sol baixo entrar no inverno. Brises verticais de madeira filtram a luz na sala.',e:'Helena Moura, Tomás Albuquerque',m:'Concreto aparente, madeira certificada, bronze',s:'Concluída'},
{n:'Pavilhão da Espera',c:'Cultural',l:'Paraty, RJ',y:2024,a:'310 m²',k:'pavilion',q:'Uma cobertura leve para quem aguarda.',t:'Uma laje fina apoiada em pilares esbeltos abriga feira, encontros e espera de barcos. O piso de pedra regional drena a água da chuva e conversa com o calçamento do centro histórico.',e:'Davi Cordeiro, Helena Moura',m:'Aço, pedra regional, madeira',s:'Concluído'},
{n:'Galeria Passagem',c:'Comercial',l:'Campinas, SP',y:2023,a:'860 m²',k:'gallery',q:'Um corredor que virou destino.',t:'Antigo galpão transformado em passagem coberta entre duas ruas. Sheds orientados ao sul trazem luz difusa e constante para lojas, ateliês e um café no miolo.',e:'Tomás Albuquerque, Iara Linhares',m:'Estrutura original, vidro, linho',s:'Concluída'},
{n:'Apartamento Intervalo',c:'Interiores',l:'Pinheiros, São Paulo',y:2025,a:'128 m²',k:'apt',q:'Pausas entre um cômodo e outro.',t:'Paredes internas foram removidas para criar uma sequência fluida entre sala, cozinha e varanda. Marcenaria contínua guarda tudo e esconde as portas. Uma faixa de luz marca o percurso.',e:'Iara Linhares',m:'Carvalho, linho, bronze escovado',s:'Concluído'},
{n:'Escola do Quintal',c:'Cultural',l:'Belo Horizonte, MG',y:2022,a:'2.400 m²',k:'school',q:'Salas que se abrem para o recreio.',t:'Salas de aula em barras paralelas definem pátios de diferentes tamanhos. Janelas altas garantem ventilação cruzada e a escola dispensa ar-condicionado na maior parte do ano.',e:'Helena Moura, Davi Cordeiro, Tomás Albuquerque',m:'Concreto, tijolo aparente, madeira',s:'Em operação'},
{n:'Hotel Terraço Sul',c:'Comercial',l:'Florianópolis, SC',y:2024,a:'5.200 m²',k:'hotel',q:'Cada quarto com o seu pedaço de céu.',t:'O edifício desce em degraus sobre a encosta e transforma cada cobertura em terraço jardim para o andar de cima. Vistas para o mar sem bloquear o vizinho e telhados verdes que reduzem o calor.',e:'Helena Moura, Davi Cordeiro, Iara Linhares',m:'Concreto, madeira, vidro, pedra',s:'Concluído'}
];
var cats=['Todos','Residencial','Interiores','Cultural','Comercial'];
var G=document.getElementById('grid'),F=document.getElementById('filters'),D=document.getElementById('dlg'),B=document.getElementById('dlg-body'),cur='Todos';
function draw(){
 F.innerHTML=cats.map(function(c){return '<button type="button" data-c="'+c+'"'+(c===cur?' aria-pressed="true"':'')+'>'+c+'</button>'}).join('');
 G.innerHTML=P.map(function(p,i){return (cur==='Todos'||p.c===cur)?'<button type="button" class="card" data-i="'+i+'"><span class="frame">'+photo(p.k,p.n)+'</span><h3>'+p.n+'</h3><p>'+p.l+' · '+p.y+' · '+p.c+'</p><span class="go">Ver projeto</span></button>':''}).join('');
}
function open(i){
 var p=P[i],nx=(i+1)%P.length;
 B.innerHTML='<div class="top"><span>'+p.c+' · '+p.y+'</span><button type="button" data-close>Fechar</button></div><div class="hero-art">'+photo(p.k,p.n)+'</div><div class="body"><div><h2 id="dt">'+p.n+'</h2><p class="q">'+p.q+'</p><p>'+p.t+'</p></div><dl><dt>Local</dt><dd>'+p.l+'</dd><dt>Ano</dt><dd>'+p.y+'</dd><dt>Área</dt><dd>'+p.a+'</dd><dt>Equipe</dt><dd>'+p.e+'</dd><dt>Materiais</dt><dd>'+p.m+'</dd><dt>Status</dt><dd>'+p.s+'</dd></dl><div class="plan">'+plan(i)+'</div><button type="button" class="send" data-next="'+nx+'">Próximo: '+P[nx].n+'</button></div>';
 if(!D.open)D.showModal();D.scrollTop=0;
}
F.addEventListener('click',function(e){var b=e.target.closest('button');if(b){cur=b.dataset.c;draw()}});
G.addEventListener('click',function(e){var b=e.target.closest('.card');if(b)open(+b.dataset.i)});
D.addEventListener('click',function(e){
 if(e.target===D||e.target.closest('[data-close]'))D.close();
 var n=e.target.closest('[data-next]');if(n)open(+n.dataset.next);
});
draw();

var b=document.getElementById('burger'),m=document.getElementById('menu');
function close(){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menu'}
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Fechar':'Menu'});
m.addEventListener('click',function(e){if(e.target.tagName==='A')close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});

var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.35});
 els.forEach(function(el,i){el.style.transitionDelay=(i*0.25)+'s';io.observe(el)});
}else els.forEach(function(el){el.classList.add('in')});

document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();this.querySelector('.send').style.display='none';document.getElementById('ok').style.display='block'});
document.getElementById('nl').addEventListener('submit',function(e){e.preventDefault();this.style.display='none';document.getElementById('nlok').style.display='block'});
})();
