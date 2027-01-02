export const name="mountain-steam";
export const id="dl_3ea3dd792210a53b4701";
export const url=new URL("../icons/nature/space-landscape-fire/mountain-steam/mountain-steam.svg?v=6b45136ac30764842f741a36ae5f9b35712d61f21e92b3de0248e1a57a49f4b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
