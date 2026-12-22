export const name="garage-home-fill";
export const id="dl_d99087e41137b7bb2861";
export const url=new URL("../icons/smart-home/doors-windows-furniture/garage-home/garage-home-fill.svg?v=331d9d33099e48b87870bcb7014878377bc81fef23c744206cc4c3f13e5b0479",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
