export const name="data-object-fill";
export const id="dl_450a784be1568081acc6";
export const url=new URL("../icons/development/code/data-object/data-object-fill.svg?v=32056001e0fee18040325eab9bb0826430eadb3264c506d22ae8c4229007e3bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
