export const THEME_KEY = 'dark_mode'

export function applyTheme(dark: boolean): void {
  document.body.classList.toggle('dark', dark)
  document.documentElement.classList.toggle('bg-shadow', dark)
  document.documentElement.classList.toggle('bg-off-white', !dark)
}

/**
 * Runs before first paint, from _document. Applies the saved theme, or the
 * system one when nothing is saved, and hides the intro for visitors who have
 * already seen it this session so it does not flash on every load.
 */
export const BEFORE_PAINT_SCRIPT = `(function(){
  var root=document.documentElement,saved=null,seen=null;
  try{saved=localStorage.getItem('${THEME_KEY}')}catch(e){}
  try{seen=sessionStorage.getItem('has_seen_intro')}catch(e){}
  var dark=saved?saved==='true':matchMedia('(prefers-color-scheme: dark)').matches;
  document.body.classList.toggle('dark',dark);
  root.classList.add(dark?'bg-shadow':'bg-off-white');
  if(seen)root.setAttribute('data-intro-seen','');
})()`
