import {attributes,deck,shuffle,round} from './rules.js';
let p,c,choice,finished,duel;
const root=document.querySelector('#game'),status=document.querySelector('#status');
function start(){const d=shuffle(deck);p=d.slice(0,6);c=d.slice(6);choice=true;finished=false;duel=null;render()}
function play(i){if(finished||duel)return;duel=round(p,c,i);if(duel.outcome)choice=duel.outcome>0;finished=!p.length||!c.length;render()}
function card(a,hidden=false){const d=document.createElement('section');d.className='card';const h=document.createElement('h2');h.textContent=hidden?'Carta adversária':a[0]+(a[6]?' ★':'');d.append(h);if(!hidden)attributes.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x+': '+a[i+1];b.disabled=!!duel||!choice||finished; b.onclick=()=>play(i);d.append(b)});return d}
function render(){root.replaceChildren();status.textContent='Você '+p.length+' × '+c.length+' CPU'+(finished?' • Fim da partida':'');
if(duel){const d=document.createElement('section');d.className='card';d.textContent=duel.a[0]+' '+duel.a[duel.i+1]+' × '+duel.b[0]+' '+duel.b[duel.i+1]+' ('+attributes[duel.i]+') • '+(duel.outcome>0?'Você ganhou!':duel.outcome<0?'CPU ganhou!':'Empate!');root.append(d);if(!finished){const b=document.createElement('button');b.textContent='Continuar';b.onclick=()=>{duel=null;render()};root.append(b)}else status.textContent+=' • '+(p.length?'Vitória!':'Derrota!');return}
root.append(card(p[0]),card(c[0],true));if(!choice){const b=document.createElement('button');b.textContent='CPU escolhe atributo';b.onclick=()=>play(Math.floor(Math.random()*5));root.append(b)}}
document.querySelector('#reset').onclick=start;document.querySelector('#mode').hidden=true;document.querySelector('#undo').hidden=true;start();
