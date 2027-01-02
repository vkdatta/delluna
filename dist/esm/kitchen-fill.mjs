export const name="kitchen-fill";
export const id="dl_9ca85212804df2c5a2a7";
export const url=new URL("../icons/smart-home/appliances-kitchen/kitchen/kitchen-fill.svg?v=74cf6142303608e18ac4c4af9c09bf87b01408e7b16dacca0d8ec15e0621df34",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
