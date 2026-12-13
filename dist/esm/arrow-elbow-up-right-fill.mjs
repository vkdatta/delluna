export const name="arrow-elbow-up-right-fill";
export const id="dl_db0bbe4258ae46f3826a";
export const url=new URL("../icons/arrows/straight/arrow-elbow-up-right/arrow-elbow-up-right-fill.svg?v=e03a4b69c39308a135010bfe3ea2a2242ccd218e766993f6d3fc61c038150e49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
