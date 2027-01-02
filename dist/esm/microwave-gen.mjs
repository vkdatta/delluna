export const name="microwave-gen";
export const id="dl_983078becb413c664efa";
export const url=new URL("../icons/smart-home/appliances-kitchen/microwave-gen/microwave-gen.svg?v=ef66b7b12e50b62598de71ee56ea95a8868c80c280d1fa18f03abf128f7b2c39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
