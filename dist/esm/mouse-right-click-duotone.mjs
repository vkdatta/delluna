export const name="mouse-right-click-duotone";
export const id="dl_595fde19b3b341879da7";
export const url=new URL("../icons/devices/computers/mouse-right-click/mouse-right-click-duotone.svg?v=985308a48612723ea215b910e8f528e007e795fc335ed086922dd044f36b9c09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
