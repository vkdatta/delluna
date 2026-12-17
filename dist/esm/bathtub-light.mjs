export const name="bathtub-light";
export const id="dl_47744aab0c8c4f14a2f7";
export const url=new URL("../icons/smart-home/appliances-kitchen/bathtub/bathtub-light.svg?v=2464653d5438c22404730011e953bb8a5e4a1fde68e1de83cb163c74a642e944",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
