export const name="view-timeline";
export const id="dl_b841ae76012f1d23a11e";
export const url=new URL("../icons/ui/layout-panels/view-timeline/view-timeline.svg?v=66b134c09aa70fd8c4b9fbc8d8678d91c66a211f086a5dc8b65158314696512a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
