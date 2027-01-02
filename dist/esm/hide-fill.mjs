export const name="hide-fill";
export const id="dl_78796b4babe3acc704d4";
export const url=new URL("../icons/ui/visibility/hide/hide-fill.svg?v=d5a28aeb71cfb1958645ab55b3ca53e8ad11a4750bedc6f75fe846940fe1ca5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
