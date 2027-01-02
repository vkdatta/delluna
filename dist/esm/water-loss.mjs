export const name="water-loss";
export const id="dl_0c692203fd69640b6d06";
export const url=new URL("../icons/nature/weather/water-loss/water-loss.svg?v=17d9a8c87b59f956587d89dedc01d696de0a0d9491a626976c1e9be710263dfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
