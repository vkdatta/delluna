export const name="flowsheet-fill";
export const id="dl_e7dbd0bf6363c3704e12";
export const url=new URL("../icons/development/code/flowsheet/flowsheet-fill.svg?v=c96976576ca62ba25f625f1881eda594d8206ca0ab01e277895ef7afbb972d26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
