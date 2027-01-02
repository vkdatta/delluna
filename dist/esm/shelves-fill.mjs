export const name="shelves-fill";
export const id="dl_8860daba3faf4561cea4";
export const url=new URL("../icons/ui/layout-panels/shelves/shelves-fill.svg?v=3c6714f1a9084e01d2abb6dce6d3f1f3555e664d8faa3e12cc461a9b2bea0e62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
