export const name="maximize-2";
export const id="dl_9e86579b7acc495b8755";
export const url=new URL("../icons/arrows/expand-collapse/maximize-2/maximize-2.svg?v=6e962e3042c0d698665bb06c1468ee1381b506d3ba7bb0fb32f3ecd73c932ffe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
