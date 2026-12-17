export const name="disc-bold";
export const id="dl_58d62c01c7f14e0dac08";
export const url=new URL("../icons/media/music-audio/disc/disc-bold.svg?v=92509a9e4561f3fc04764d3318a1c9976a73409a99f84eb818ad776b6b760248",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
