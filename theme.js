// Applies a client's branding to the page
const DEFAULT_BRAND={name:'XM Pounce & Buzz Arena',accent:'#ff7d0a',bg:'#000000',card:'#ffffff',ink:'#111111',font:'Poppins',logo:'',backdrop:''};
const FONTS=['Poppins','Inter','Montserrat','Roboto','Nunito','Lato','Oswald','Merriweather','Playfair Display','Baloo 2'];
function applyBrand(data){
  const b={...DEFAULT_BRAND,...data}, st=document.documentElement.style;
  const n=parseInt(b.accent.slice(1),16), light=(n>>16)*.299+(n>>8&255)*.587+(n&255)*.114>140;
  Object.entries({'--go':b.accent,'--gotext':light?'#111111':'#ffffff','--bg':b.bg,'--card':b.card,'--ink':b.ink,'--line':b.ink+'33'})
    .forEach(([k,v])=>st.setProperty(k,v));
  st.colorScheme='light';
  let link=document.getElementById('gfont');
  if(!link){link=document.createElement('link');link.id='gfont';link.rel='stylesheet';document.head.append(link)}
  link.href='https://fonts.googleapis.com/css2?family='+b.font.replace(/ /g,'+')+':wght@400;700&display=swap';
  document.body.style.fontFamily=`'${b.font}',system-ui,sans-serif`;
  document.body.style.background=b.backdrop?`url("${b.backdrop}") center/cover fixed ${b.bg}`:b.bg;
  document.title=b.name;
  document.querySelectorAll('.brand').forEach(e=>e.textContent=b.name);
  document.querySelectorAll('.logo').forEach(e=>e.src=b.logo||'logo.png');
}
const CLIENT=(new URLSearchParams(location.search).get('client')||'default').toLowerCase().replace(/[^a-z0-9-]/g,'')||'default';
applyBrand();
if(!window.DASHBOARD)firebase.database().ref('brands/'+CLIENT).on('value',s=>applyBrand(s.val()),()=>{});
