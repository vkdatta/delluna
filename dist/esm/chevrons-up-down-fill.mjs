export const name="chevrons-up-down-fill";
export const id="dl_71f8d97c9cc74c50a27d";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up-down/chevrons-up-down-fill.svg?v=a9149a044f0d0146f07a2a832da2a40d563b0aaa2ac353a0385d553f2a2cdd67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
