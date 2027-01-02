export const name="mobile-theft";
export const id="dl_28a2cc5b8ca7d957a911";
export const url=new URL("../icons/mobile/phone/mobile-theft/mobile-theft.svg?v=5f1772c2c6701a753146eb43e1782bc6333e0ed768708cf42654ba3b325d2689",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
