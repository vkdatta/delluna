export const name="iron-fill";
export const id="dl_ccb199b72bb18e7daf56";
export const url=new URL("../icons/smart-home/appliances-kitchen/iron/iron-fill.svg?v=db88358fad6b7965bc06293d9a8b9ed6e7c6a28dca47d469d47b0907c4737afb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
