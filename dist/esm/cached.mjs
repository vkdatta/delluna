export const name="cached";
export const id="dl_d66a4d623ad54323ac55";
export const url=new URL("../icons/arrows/swap-sync/cached/cached.svg?v=46ed0e26c26dcc8a7730ba30fb9d216299f8284c2138a6efb3cb443ecf17be20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
