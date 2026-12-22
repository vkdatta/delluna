export const name="arrow-down-0-1";
export const id="dl_597e7dea3e59497991ab";
export const url=new URL("../icons/arrows/straight/arrow-down-0-1/arrow-down-0-1.svg?v=08a93c9aff87a0208d4260e2ba556403b49d7694a6afe604b5aecde69d5af096",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
