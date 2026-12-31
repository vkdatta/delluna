export const name="monitor-arrow-up-thin";
export const id="dl_5fa953de5045477a9640";
export const url=new URL("../icons/devices/computers/monitor-arrow-up/monitor-arrow-up-thin.svg?v=4343f8d7c9dc722621fc3a5982d8199b827405387495dcc213446e0fc15fb18f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
