export const name="ramp-right-fill";
export const id="dl_d22dda72c6ea5d903284";
export const url=new URL("../icons/arrows/straight/ramp-right/ramp-right-fill.svg?v=22bfdd69538bf7b14a12127cb7996e187f21b92e71f423b8b21870e477e99710",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
