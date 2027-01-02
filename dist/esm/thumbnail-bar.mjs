export const name="thumbnail-bar";
export const id="dl_d6d71ff57764cd348021";
export const url=new URL("../icons/ui/layout-panels/thumbnail-bar/thumbnail-bar.svg?v=cf6cc6f1d7689a86030d51654a4d0293422ee6d153112fe0f0505adf7a8a9853",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
