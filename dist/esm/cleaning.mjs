export const name="cleaning";
export const id="dl_b3714fa4399f4ed6f5ea";
export const url=new URL("../icons/smart-home/appliances-kitchen/cleaning/cleaning.svg?v=1f1969eb2427955ce3b0ca42a899a387d2f8b374f5a0197003e989d741a2a5e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
