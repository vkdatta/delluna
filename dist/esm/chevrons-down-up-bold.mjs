export const name="chevrons-down-up-bold";
export const id="dl_d1d85aba20234552abfa";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-down-up/chevrons-down-up-bold.svg?v=cdb017c1f18feb8a4ca57c9a5b6a57c4f5565b57672e76469ab5838226a0eab1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
