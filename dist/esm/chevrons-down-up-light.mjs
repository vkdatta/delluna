export const name="chevrons-down-up-light";
export const id="dl_35e8f893525c46ef9c15";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down-up/chevrons-down-up-light.svg?v=2f0d7e07047437c3b241ecfd18b5702c0a8e070e1de0f12c372843a519b5ea0a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
