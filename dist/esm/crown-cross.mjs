export const name="crown-cross";
export const id="dl_afd74669e30d46189499";
export const url=new URL("../icons/leisure/fashion/crown-cross/crown-cross.svg?v=4eb0cd2366685d358792d634478b49a524029be92bff007fd77d05c2f3097a1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
