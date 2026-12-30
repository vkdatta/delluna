export const name="chevrons-left-right-ellipsis-light";
export const id="dl_2a7c53c6351b40e6a002";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-light.svg?v=380151dd058ea81d0d598931f2186eee12ca4971abaacc5f3baa656c1e32ce00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
