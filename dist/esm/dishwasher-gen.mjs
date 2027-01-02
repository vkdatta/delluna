export const name="dishwasher-gen";
export const id="dl_f97edcc816b1f5529980";
export const url=new URL("../icons/smart-home/appliances-kitchen/dishwasher-gen/dishwasher-gen.svg?v=c6e2496e80024feca44dbb9fd1f92cfca1f0a47afc94576603137b0fa43e750c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
