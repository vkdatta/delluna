export const name="screen-record-fill";
export const id="dl_bbf9d0f1c4d6a3fcd51e";
export const url=new URL("../icons/mobile/screen-display/screen-record/screen-record-fill.svg?v=6a40b662d4eb3f471976dfb52f18810a85d92aa9544813041f2e35d9032a7754",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
