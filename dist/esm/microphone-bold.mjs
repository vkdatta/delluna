export const name="microphone-bold";
export const id="dl_2585d5535f184c8f9d3d";
export const url=new URL("../icons/media/audio-devices-volume/microphone/microphone-bold.svg?v=129f28eb3ba66fd180d860b3e46f0e794af24700d05e7cc025aac560a9469f64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
