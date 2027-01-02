export const name="background-dot-small-fill";
export const id="dl_66bad2ea8ab1868775bd";
export const url=new URL("../icons/shapes/lines-dots-patterns/background-dot-small/background-dot-small-fill.svg?v=fad33710af7f3192a8e7a30759503d47f9d076376d738a39c7ee53f8da11b51b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
