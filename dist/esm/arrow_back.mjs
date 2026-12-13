export const name="arrow_back";
export const id="dl_d25f1fe91c87871d603b";
export const url=new URL("../icons/arrows/straight/arrow_back/arrow_back.svg?v=6e69a08b016598d27b60f1abd622b39b194ca8950296e43b8c5316904868ca31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
