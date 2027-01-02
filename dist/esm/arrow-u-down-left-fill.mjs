export const name="arrow-u-down-left-fill";
export const id="dl_27b5c2b397174cf6b95a";
export const url=new URL("../icons/arrows/straight/arrow-u-down-left/arrow-u-down-left-fill.svg?v=249773900137d692b03fea663a22beefae884f2cc8da1a9341f4d7c1f6ef0deb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
