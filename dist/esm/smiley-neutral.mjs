export const name="smiley-neutral";
export const id="dl_0b839909c32a83930718";
export const url=new URL("../icons/people/faces-emotions/smiley-neutral/smiley-neutral.svg?v=ffa39163add2c5235ba04f1c89e1ef1c7a2c7ccff6f0ec8b78d94578d81cdc5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
