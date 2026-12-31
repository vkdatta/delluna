export const name="function-arrow";
export const id="dl_4ef508e8b149469785a9";
export const url=new URL("../icons/math/operators/function-arrow/function-arrow.svg?v=00cc923ddd509bf59f98e35afbde7bbe8f729ed2c977e7b4d472915db412f607",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
