export const name="iframe-off";
export const id="dl_9f00580b7861ddda7951";
export const url=new URL("../icons/development/code/iframe-off/iframe-off.svg?v=4f4628ebc0aa7f6a426f4a490e33018f6cea4a166af31bd165f064d1f6badf56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
