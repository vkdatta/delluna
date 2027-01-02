export const name="water-bottle-fill";
export const id="dl_25def0094eabc1e1a57e";
export const url=new URL("../icons/food-drink/drinks/water-bottle/water-bottle-fill.svg?v=2a53f3d707ada3953dc0d99c93e40f63e0feb9474d6deaceb709be788e42f5af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
