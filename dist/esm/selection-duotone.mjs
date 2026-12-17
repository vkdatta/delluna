export const name="selection-duotone";
export const id="dl_b0eebf778e62e684fe8a";
export const url=new URL("../icons/ui/selection-controls/selection/selection-duotone.svg?v=58ad0fe50f15299c566ecd6052bd859ab486c5a6b230b0f59070dbf65169af71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
