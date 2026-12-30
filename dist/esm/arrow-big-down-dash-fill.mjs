export const name="arrow-big-down-dash-fill";
export const id="dl_637f987c340a4b15bbe8";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down-dash/arrow-big-down-dash-fill.svg?v=d7180911107fd4bd3cd91e6df638c55ed95c257460d1dff3dce2e08da991c06d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
