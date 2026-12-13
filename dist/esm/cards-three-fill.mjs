export const name="cards-three-fill";
export const id="dl_70a717117f364bcc8d60";
export const url=new URL("../icons/finance-commerce/payments-cards/cards-three/cards-three-fill.svg?v=028850b94adfebb782c6fe03e8849cfe6f091810696b968f089f41c9bde71337",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
