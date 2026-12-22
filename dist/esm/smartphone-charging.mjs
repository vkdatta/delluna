export const name="smartphone-charging";
export const id="dl_10642f8432e64ca6b773";
export const url=new URL("../icons/mobile/phone/smartphone-charging/smartphone-charging.svg?v=7bdc4d9973d406620a621bb1701749b98e1f5388f882b5129d27f7b640e69a4a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
