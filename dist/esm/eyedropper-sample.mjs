export const name="eyedropper-sample";
export const id="dl_c3cfcf647b9442c0a786";
export const url=new URL("../icons/drawing-design/drawing-tools/eyedropper-sample/eyedropper-sample.svg?v=204acc2eea201914f3aad11b1d0b8463e16e6d08f2496b1ac19fc819cbd2f08a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
