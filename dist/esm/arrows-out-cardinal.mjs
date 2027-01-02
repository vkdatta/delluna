export const name="arrows-out-cardinal";
export const id="dl_9f00c7d53dbb43ff9cc9";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-cardinal/arrows-out-cardinal.svg?v=094c06956480ef125fccfbd11936508b78f068547a028fc4d416962edbde9417",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
