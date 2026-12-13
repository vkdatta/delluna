export const name="moon-stars-light";
export const id="dl_4636ce88d220456c9782";
export const url=new URL("../icons/nature/weather/moon-stars/moon-stars-light.svg?v=56cca5eb4e2b1410dc777ed38d814b2a610076193975ed22addeb969cd81f5b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
