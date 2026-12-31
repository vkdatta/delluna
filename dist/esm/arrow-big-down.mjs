export const name="arrow-big-down";
export const id="dl_f4ac0b4d3e7540d7bdc7";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down/arrow-big-down.svg?v=8bc8ac4de9f673d52d42ccdf95b67feaa99f3250fd69370da25e51a882d2c54f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
