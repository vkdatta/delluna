export const name="history-fill";
export const id="dl_3f5a0706c249adcab641";
export const url=new URL("../icons/time/clocks-timers/history/history-fill.svg?v=b01322817a2a3022bd9ec1f6154fc05a91a25f07f26f31ad265037991a594a40",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
