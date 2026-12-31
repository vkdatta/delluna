export const name="moving-beds-fill";
export const id="dl_4141c9d023b79e5d1d73";
export const url=new URL("../icons/smart-home/doors-windows-furniture/moving-beds/moving-beds-fill.svg?v=8a529c86ad998a02534a40825fdb943e702b53162730b4508ac44df1d33f3cef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
