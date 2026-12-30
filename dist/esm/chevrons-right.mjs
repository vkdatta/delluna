export const name="chevrons-right";
export const id="dl_54b3e7b6a63e467e9b28";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right/chevrons-right.svg?v=33cea830490164914e22be6efc1baa6cec64fa9bfe400a78a14db6658b044982",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
