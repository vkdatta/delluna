export const name="airplane-takeoff-fill";
export const id="dl_fbe14ba5a69c4c7da283";
export const url=new URL("../icons/transport/air-sea/airplane-takeoff/airplane-takeoff-fill.svg?v=4a4cf1a5889f5302048548d0c41d3ddb0fd4a28ec64b164dc34636cdc66ad62d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
