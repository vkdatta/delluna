export const name="plus-minus";
export const id="dl_5205df930d4040d4a4ba";
export const url=new URL("../icons/math/operators/plus-minus/plus-minus.svg?v=69f57daac8cfa870b406f70915aad73f6ec24f18bb0fd49acaa6321944c60ad8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
