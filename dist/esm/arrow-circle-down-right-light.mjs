export const name="arrow-circle-down-right-light";
export const id="dl_6682a051e3f547fcadf5";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-down-right/arrow-circle-down-right-light.svg?v=c11c3e905e2c07da5a7c5249587d469f1b01b0f1d5032c582ece5f206c7e0cf0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
