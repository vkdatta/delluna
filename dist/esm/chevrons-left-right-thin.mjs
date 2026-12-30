export const name="chevrons-left-right-thin";
export const id="dl_c72579b617f148558d33";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right/chevrons-left-right-thin.svg?v=c057222cd9c6baf9d6cae21292dcee00063168ada0e20b970df9ec53cc327b81",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
