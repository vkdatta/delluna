export const name="chevron-right-fill";
export const id="dl_c0f11b690c8742519a03";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-right/chevron-right-fill.svg?v=94fe2fc2629533a13dc78705e0fa5aeb6143196d1ab4eeb831c3fd2a890d615f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
