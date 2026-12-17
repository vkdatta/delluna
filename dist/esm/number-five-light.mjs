export const name="number-five-light";
export const id="dl_de5a6ed1220a4744bf57";
export const url=new URL("../icons/math/numbers/number-five/number-five-light.svg?v=ebd54f98b6cbe1726a76d228942a6d841ba796165ead8a78ae496d805add098b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
