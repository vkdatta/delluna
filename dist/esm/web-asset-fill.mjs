export const name="web-asset-fill";
export const id="dl_7452ca0a652619654e65";
export const url=new URL("../icons/ui/windows-tabs/web-asset/web-asset-fill.svg?v=1626733958d803c239dbb034f6c2238a9f47c8144dbb8038940f970f71e5d636",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
