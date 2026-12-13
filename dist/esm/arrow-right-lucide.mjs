export const name="arrow-right-lucide";
export const id="dl_f3ac3d3e9be74cf5a538";
export const url=new URL("../icons/arrows/straight/arrow-right-lucide/arrow-right-lucide.svg?v=4eca729b5bc52d4eba060e21087f1bc97ecb7e9909e5b583768889fdc7947c63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
