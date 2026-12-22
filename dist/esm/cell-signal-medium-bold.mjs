export const name="cell-signal-medium-bold";
export const id="dl_880cffcedc124c5ca575";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-medium/cell-signal-medium-bold.svg?v=d8c05338ca27504f3897a4b94b1ef07b7f956c253a7935b11739b3c8522cbb22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
