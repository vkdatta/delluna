export const name="fit-page-height-fill";
export const id="dl_5dd382d70b9e8cfb7ebf";
export const url=new URL("../icons/arrows/expand-collapse/fit-page-height/fit-page-height-fill.svg?v=ccd8c78660ae1eba004ab093b9485b9f2f245b66c9222a5cf1ef611ae4bdc544",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
