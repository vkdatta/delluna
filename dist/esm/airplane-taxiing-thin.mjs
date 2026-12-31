export const name="airplane-taxiing-thin";
export const id="dl_11119ecfaa504dd98eba";
export const url=new URL("../icons/transport/air-sea/airplane-taxiing/airplane-taxiing-thin.svg?v=4dbb31c51655fef0ace15eb5ac2ce91b6e909bd5f0e90f032ca3f234123f4706",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
