export const name="arrow-elbow-up-left-bold";
export const id="dl_16c68b2be6b740b2af9f";
export const url=new URL("../icons/arrows/straight/arrow-elbow-up-left/arrow-elbow-up-left-bold.svg?v=0878c6f763cc6bb3ae665df43bc4365834de58b75d4100c6edd7cd516d0102de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
