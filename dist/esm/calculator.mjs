export const name="calculator";
export const id="dl_4b87c1eda3f444ac9578";
export const url=new URL("../icons/math/operators/calculator/calculator.svg?v=ebd2c2a85b948159dcb199824ac220eef8701869a4afec99be47696e15f7bf81",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
