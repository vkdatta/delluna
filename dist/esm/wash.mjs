export const name="wash";
export const id="dl_cdd6d376ae49db83719e";
export const url=new URL("../icons/transport/cars-road/wash/wash.svg?v=d5a32782a9d41e3f57ed3672bc389bc060582e4d03594c2efb5af4cc20ec6590",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
