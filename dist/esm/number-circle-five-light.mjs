export const name="number-circle-five-light";
export const id="dl_10248b181a8d46fe833d";
export const url=new URL("../icons/math/numbers/number-circle-five/number-circle-five-light.svg?v=d698362db7ec3cca617106b802ef5feef82ef41af6a6ff47416186f349360ea4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
