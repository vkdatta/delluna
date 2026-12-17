export const name="hurricane-duotone";
export const id="dl_6f320571b1ca4b0a95e6";
export const url=new URL("../icons/nature/weather/hurricane/hurricane-duotone.svg?v=45769a1dcba1787807e3d7a41f2739dbbc561753492f6f8309196fe33f44c45d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
