export const name="arrow-left-lucide";
export const id="dl_e908de2aa2b74221a6a6";
export const url=new URL("../icons/arrows/straight/arrow-left-lucide/arrow-left-lucide.svg?v=51a979337e1f5b2caaa62b05ad86bab205f4da45933f44669455924d0c0043a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
