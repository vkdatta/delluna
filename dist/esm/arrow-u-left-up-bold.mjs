export const name="arrow-u-left-up-bold";
export const id="dl_8836de9fad924f2bbc69";
export const url=new URL("../icons/arrows/straight/arrow-u-left-up/arrow-u-left-up-bold.svg?v=28f5876818ee9ae2ccab42cc8a6582092e372413039328b215a78cdda4db48db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
