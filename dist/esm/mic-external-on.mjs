export const name="mic-external-on";
export const id="dl_10337c124b1456b1008f";
export const url=new URL("../icons/media/audio-devices-volume/mic-external-on/mic-external-on.svg?v=f8c0efc9f115b3c0da583a2d0d41ea96bcd6fef1cdeb965b13defc4b75315965",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
