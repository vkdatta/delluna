export const name="background-dot-large";
export const id="dl_f370eb2935359553f593";
export const url=new URL("../icons/shapes/lines-dots-patterns/background-dot-large/background-dot-large.svg?v=44819e63aaabde98c14f0dd2eb7e018eab61b73ffd3abefbdfd859a9bb150966",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
