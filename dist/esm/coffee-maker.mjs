export const name="coffee-maker";
export const id="dl_15c1132d27f4fb41dcac";
export const url=new URL("../icons/smart-home/appliances-kitchen/coffee-maker/coffee-maker.svg?v=29bf9d881917bb93c794aab857ab13271634e652221e406dbf4cddbd4e8f32aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
