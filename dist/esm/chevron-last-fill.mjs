export const name="chevron-last-fill";
export const id="dl_2e4f6b0e5e834f9b9b4c";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-last/chevron-last-fill.svg?v=7941895dd2f69425d280abd8a807b1187bff748b5406904b7ec07cc106d3db63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
