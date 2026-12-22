export const name="package-plus";
export const id="dl_2a1db794ac88496d8213";
export const url=new URL("../icons/finance-commerce/shopping-retail/package-plus/package-plus.svg?v=782121db678433eaf9ce0fd5751bbe4d336a8b433233848739814b7fb13d2ef9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
