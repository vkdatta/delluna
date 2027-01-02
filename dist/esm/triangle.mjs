export const name="triangle";
export const id="dl_089004979c8849ad90b9";
export const url=new URL("../icons/shapes/basic-shapes/triangle/triangle.svg?v=6880ebdc8a387aea44ef19c69b6c403a373f98a9fa7dcc7ee5474a6296df9922",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
