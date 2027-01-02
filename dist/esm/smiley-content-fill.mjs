export const name="smiley-content-fill";
export const id="dl_279e944e1fe5ddaa7173";
export const url=new URL("../icons/people/faces-emotions/smiley-content/smiley-content-fill.svg?v=d33376365aa627df60e1adc6a392965ec5ac6deac1b677f600243f63bb025286",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
