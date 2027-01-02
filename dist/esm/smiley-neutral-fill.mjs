export const name="smiley-neutral-fill";
export const id="dl_fd00601b8447b62065e9";
export const url=new URL("../icons/people/faces-emotions/smiley-neutral/smiley-neutral-fill.svg?v=957f18f6bb9e5a93487eb275df18c501dee9ea225de732a596581bde1167f91a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
