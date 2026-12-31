export const name="headphones-thin";
export const id="dl_edd5fab98776408e9414";
export const url=new URL("../icons/media/audio-devices-volume/headphones/headphones-thin.svg?v=46f12164ecbb0ddeff04fcd776e1ac17da51bc912cf47e97500e14ab14fb35cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
