export const name="mobile-tap";
export const id="dl_f6c3c3a816f5c3961ff2";
export const url=new URL("../icons/mobile/phone/mobile-tap/mobile-tap.svg?v=ea6383330aad9e4cbb968d9d3862029c78711cd16b14d8828094c4a531982b99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
