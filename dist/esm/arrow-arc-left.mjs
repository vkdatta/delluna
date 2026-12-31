export const name="arrow-arc-left";
export const id="dl_322cfcb0853a4a3380a1";
export const url=new URL("../icons/arrows/straight/arrow-arc-left/arrow-arc-left.svg?v=0b7c1aaef1955f5ba7b06a6b76b5de5040c7569b42b0dc3581041944f9ef858b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
