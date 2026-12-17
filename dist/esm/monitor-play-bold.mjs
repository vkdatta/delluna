export const name="monitor-play-bold";
export const id="dl_044a2b6e24c446eda100";
export const url=new URL("../icons/devices/computers/monitor-play/monitor-play-bold.svg?v=f6602f00ac94e160a4b9cf8ee3ec5232ce6b497886379bba94aef542ac10d7a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
