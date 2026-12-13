export const name="circle-ellipsis";
export const id="dl_571c3514039442dc82f8";
export const url=new URL("../icons/ui/menus-navigation/circle-ellipsis/circle-ellipsis.svg?v=dd9f622aa4651d3b19f7abcda3f4a1d0857eb640b31a38ee6f86fbf18fdaaf0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
