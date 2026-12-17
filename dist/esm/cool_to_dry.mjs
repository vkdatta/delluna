export const name="cool_to_dry";
export const id="dl_22b94b1da0ef4c72a349";
export const url=new URL("../icons/smart-home/climate-hvac/cool_to_dry/cool_to_dry.svg?v=45be2e83932ed680f8058b51e4fb5bfe8c55a668fbffb52d82f8c5ccccded246",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
