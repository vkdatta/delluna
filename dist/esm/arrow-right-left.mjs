export const name="arrow-right-left";
export const id="dl_8b11658e8b1c4aba9367";
export const url=new URL("../icons/arrows/straight/arrow-right-left/arrow-right-left.svg?v=f911849ae4c158bc7b0167f2251d975d725fa8d14178869703e0c5626f60a35e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
