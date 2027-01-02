export const name="confirmation-number-fill";
export const id="dl_aef3403c21923fc9a679";
export const url=new URL("../icons/math/numbers/confirmation-number/confirmation-number-fill.svg?v=fe8080e6b26265078f112171753e7884ffc0d43eab4c67151b7e1cd0b5455454",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
