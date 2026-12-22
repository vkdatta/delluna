export const name="background-dot-large";
export const id="dl_f370eb2935359553f593";
export const url=new URL("../icons/shapes/lines-dots-patterns/background-dot-large/background-dot-large.svg?v=7eaf3817ff66d99aa5f8d742da1c4bbcc99734dddcb623df6d2386472f6946ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
