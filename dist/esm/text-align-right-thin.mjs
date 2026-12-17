export const name="text-align-right-thin";
export const id="dl_4f45806a4b9187197031";
export const url=new URL("../icons/text-editing/alignment/text-align-right/text-align-right-thin.svg?v=922bb469eefde66a6dd5ff9edc01d513da3cb3d94957d88b9da178ce196f2d85",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
