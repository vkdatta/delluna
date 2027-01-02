export const name="moon-stars-fill";
export const id="dl_603b2233944e036fc021";
export const url=new URL("../icons/nature/weather/moon-stars/moon-stars-fill.svg?v=63b50c444158d7ed00f898b1533d23983aa2c53a80f2ca2e28be51da69141508",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
