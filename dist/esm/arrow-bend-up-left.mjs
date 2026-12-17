export const name="arrow-bend-up-left";
export const id="dl_0cfdef119b67401b9671";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-left/arrow-bend-up-left.svg?v=02601c0fc7977eb1c19ae272344808cccc9ee69802a5ee958b317839ed83d36b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
