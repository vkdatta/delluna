export const name="ping-pong-light";
export const id="dl_5532f90e47dc486bad2b";
export const url=new URL("../icons/leisure/sports/ping-pong/ping-pong-light.svg?v=aa4e9d2c7333408ba7aca2350fc4a80565170857bf7de51910670d9d5da4237d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
