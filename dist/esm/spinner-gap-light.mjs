export const name="spinner-gap-light";
export const id="dl_bb934a4f264e5f7e62d7";
export const url=new URL("../icons/ui/loading-progress/spinner-gap/spinner-gap-light.svg?v=79fa7992c3714f848a4eb1f9bc9f6eda3d4cb080850e396abdd8148afb3e1e4f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
