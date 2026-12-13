export const name="caret-circle-double-left-light";
export const id="dl_5b8c422e5e5c47e58ba4";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-double-left/caret-circle-double-left-light.svg?v=9e712a8b7111f08552bbfa7735b3e86d4210a456d41bec0c9402b111723492f6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
