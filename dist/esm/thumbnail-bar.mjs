export const name="thumbnail-bar";
export const id="dl_d6d71ff57764cd348021";
export const url=new URL("../icons/ui/layout-panels/thumbnail-bar/thumbnail-bar.svg?v=205ffdd537596ff847fb35ce23f07f0d5ce7956fa35902c4d1ae12691f5f8c56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
