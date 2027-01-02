export const name="right-panel-close-fill";
export const id="dl_1d58ac5697c083e573fe";
export const url=new URL("../icons/ui/layout-panels/right-panel-close/right-panel-close-fill.svg?v=b8e2d4627887db101d466bc48ddd8a2b4fc77ab1f4bc1d724169a9f730015256",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
