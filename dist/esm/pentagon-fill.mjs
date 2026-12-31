export const name="pentagon-fill";
export const id="dl_811422cda0034f7d9713";
export const url=new URL("../icons/shapes/basic-shapes/pentagon/pentagon-fill.svg?v=360b285b6285cc665dfd2b82143f538fd81d547d2d40278e2ea6752ea2b69b23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
