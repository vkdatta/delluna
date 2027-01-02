export const name="view-compact";
export const id="dl_2a14de83a938884d379e";
export const url=new URL("../icons/ui/layout-panels/view-compact/view-compact.svg?v=4b9ffb29dd7ba623de9bb8e21a93848b0dc0ec1961018102d742a3104921b659",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
