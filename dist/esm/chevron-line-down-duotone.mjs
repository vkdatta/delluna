export const name="chevron-line-down-duotone";
export const id="dl_b6e31eb15a5b4d25b3f2";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-down/chevron-line-down-duotone.svg?v=73e37fbb43f7cd83583eaefac6b5c9268adec1665f4fe430df1bf769f9bf8178",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
