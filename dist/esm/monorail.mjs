export const name="monorail";
export const id="dl_ad1728ba6148ab8189a3";
export const url=new URL("../icons/transport/public-transit/monorail/monorail.svg?v=053ab3dafe5af615d5b7251ee29dce7a88807d3ad2ff99b020e6ea71bd402934",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
