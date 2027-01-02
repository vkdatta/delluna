export const name="ifl-fill";
export const id="dl_e7c11f84c4a2a92c3a3a";
export const url=new URL("../icons/development/code/ifl/ifl-fill.svg?v=c2466950062caff51cc9409ad1b2ecd552d4a420c5f238071370de668dfe0341",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
