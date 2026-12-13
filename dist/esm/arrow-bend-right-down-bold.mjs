export const name="arrow-bend-right-down-bold";
export const id="dl_557e625640db4233b1a6";
export const url=new URL("../icons/arrows/straight/arrow-bend-right-down/arrow-bend-right-down-bold.svg?v=c5b28e6d138045ad3def669730cfe6c816bf867e4c8a3af394f811e1ba6f605f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
