export const name="all-inclusive";
export const id="dl_bb01d66a3fa857dbaa62";
export const url=new URL("../icons/ui/selection-controls/all-inclusive/all-inclusive.svg?v=e24a59144162843863f3de5abfb9e4770c9932aa0ebdafc2b28c56075563f13a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
