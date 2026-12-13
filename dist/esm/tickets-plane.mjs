export const name="tickets-plane";
export const id="dl_f9d991da56db4ae2b4e1";
export const url=new URL("../icons/transport/air-sea/tickets-plane/tickets-plane.svg?v=156b212a5283c8d978bf5fdd81275222acfad185a1ca128748f94c9447d2f84f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
