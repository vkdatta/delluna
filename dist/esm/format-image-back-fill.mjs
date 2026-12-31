export const name="format-image-back-fill";
export const id="dl_5e8a724842f95bef5179";
export const url=new URL("../icons/text-editing/formatting/format-image-back/format-image-back-fill.svg?v=a3ed65ba750f11952db95c8308342f2c0242ce79025ec43e7416c53796672079",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
