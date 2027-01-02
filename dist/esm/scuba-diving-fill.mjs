export const name="scuba-diving-fill";
export const id="dl_0ebc48f92bb3549a2a2a";
export const url=new URL("../icons/leisure/sports/scuba-diving/scuba-diving-fill.svg?v=eb19d2fd393e431787d8ca60cb3a18aabd953826ddd8db451ac00d4511efc5e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
