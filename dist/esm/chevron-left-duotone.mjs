export const name="chevron-left-duotone";
export const id="dl_11d43036831043b9be0e";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-left/chevron-left-duotone.svg?v=e07effd3923d12991b918226d7eccb607f5f9dc40e599e52f9d4ff8f3ea69381",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
