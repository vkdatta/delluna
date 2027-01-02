export const name="rotate-90-degrees-cw";
export const id="dl_1d594f4d672c756c76aa";
export const url=new URL("../icons/arrows/swap-sync/rotate-90-degrees-cw/rotate-90-degrees-cw.svg?v=71ceb222197a6c614c55e848bddb875a20810e7d7ea75830f1894d8b6b8bde1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
