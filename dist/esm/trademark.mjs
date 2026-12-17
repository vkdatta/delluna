export const name="trademark";
export const id="dl_20bcc7eafeb137c7d8b7";
export const url=new URL("../icons/symbols/flags-signs/trademark/trademark.svg?v=7b22f06a0d4e0df499ca87db902baa6173bb7d5ab435a88f1d38cd908821d6bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
