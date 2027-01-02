export const name="candle";
export const id="dl_85f872ad5da9b2ffde18";
export const url=new URL("../icons/smart-home/lighting/candle/candle.svg?v=041f4a0c951caafa89893427d379044e73c4cde7c3171d06934f61e162bc3bc7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
