export const name="heart-minus";
export const id="dl_52f6ad22ef0b4ec19d0b";
export const url=new URL("../icons/symbols/ratings-favorites/heart-minus/heart-minus.svg?v=f2ff211441ec2bc789b44a422775b03133c08b969c0bc7de2460d96a39d0c956",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
