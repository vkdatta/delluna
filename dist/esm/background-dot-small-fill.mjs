export const name="background-dot-small-fill";
export const id="dl_66bad2ea8ab1868775bd";
export const url=new URL("../icons/shapes/lines-dots-patterns/background-dot-small/background-dot-small-fill.svg?v=4be454dbec91bee7cfb0401643566d89d55ac737456d4a4887f48e94e53c3bed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
