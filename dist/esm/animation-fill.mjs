export const name="animation-fill";
export const id="dl_97aa1839de2f8c65aade";
export const url=new URL("../icons/media/video-cinema/animation/animation-fill.svg?v=72b6837f63804dc9852f1026656e5a6dd364a302b37105cf455e3e9954ea0b0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
