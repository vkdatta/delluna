export const name="dinner-dining-fill";
export const id="dl_d00a62dab8871ffc4eb9";
export const url=new URL("../icons/food-drink/food/dinner-dining/dinner-dining-fill.svg?v=e8ca7081de662e4ec2abcd54308db8b6ed2c513c33ebf0c00ee09f6fc19b7cf7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
