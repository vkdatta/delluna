export const name="arrow-back-2-fill";
export const id="dl_c56e83b74eb7c3ca00b5";
export const url=new URL("../icons/arrows/straight/arrow-back-2/arrow-back-2-fill.svg?v=d87b863ea3f276f3edee4cddb9bff5848b78f83301ec340608c1cfaa3c8686ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
