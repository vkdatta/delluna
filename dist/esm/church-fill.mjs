export const name="church-fill";
export const id="dl_6b6f0b074584041c58f3";
export const url=new URL("../icons/maps-places/buildings/church/church-fill.svg?v=41dbabfe9d95cb0dcbe98348647ee870796867716d47a7eb7193c29e0122d47a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
