export const name="print_connect";
export const id="dl_31e5ed65f2b7b41f03c5";
export const url=new URL("../icons/devices/peripherals/print_connect/print_connect.svg?v=a3199e9af4e2fdf9a6194a1edd699dd2cad8af4077902d9e8d37f1bc40abed12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
