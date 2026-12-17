export const name="buildings-fill";
export const id="dl_7e647561b3334720b230";
export const url=new URL("../icons/maps-places/buildings/buildings/buildings-fill.svg?v=887859507bd2d8e88416f359c5bd42ca23ebb63141a71c3276fca8e31d3cf252",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
