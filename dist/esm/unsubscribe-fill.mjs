export const name="unsubscribe-fill";
export const id="dl_b467cde8076042c8d83b";
export const url=new URL("../icons/communication/email/unsubscribe/unsubscribe-fill.svg?v=e413d5b9a50bcf27c95b12d296d4562e826863f28725aa28509a54ac5c551ef3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
