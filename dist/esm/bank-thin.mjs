export const name="bank-thin";
export const id="dl_d827fb3ba9ab4b61bae1";
export const url=new URL("../icons/maps-places/buildings/bank/bank-thin.svg?v=c1b0ae091870ca181324ba38ef1740541dbbfa7c49547ce0cce1efcbe3cf3052",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
