const picker=document.querySelector("select");
const current=document.documentElement.lang;
const known=code=>Array.from(picker.options).some(option=>option.value===code);
function preferred(){
  try{const saved=localStorage.getItem("lakefishing-lang");if(known(saved))return saved}catch{}
  const lang=navigator.language.toLowerCase();
  if(lang.startsWith("zh"))return /hant|tw|hk|mo/.test(lang)?"zh-Hant":"zh-Hans";
  return known(lang.split("-")[0])?lang.split("-")[0]:"en";
}
if(picker.dataset.auto==="yes")location.replace("./"+preferred()+"/");
picker.addEventListener("change",()=>{
  const lang=picker.value;
  if(!known(lang))return;
  try{localStorage.setItem("lakefishing-lang",lang)}catch{}
  location.assign(picker.dataset.auto==="yes"?"./"+lang+"/":"../"+lang+"/");
});
