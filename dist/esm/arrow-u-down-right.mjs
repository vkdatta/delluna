export const name="arrow-u-down-right";
export const id="dl_a696153ceb6b465fa9c9";
export const url=new URL("../icons/arrows/straight/arrow-u-down-right/arrow-u-down-right.svg?v=73f9b0b1a1b672db8a1c5832d3026db5b1c205d3b4037ff7762c1b55f79a6086",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
