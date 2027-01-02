export const name="personal-bag-question";
export const id="dl_615037c6d95d9c9fdcae";
export const url=new URL("../icons/finance-commerce/shopping-retail/personal-bag-question/personal-bag-question.svg?v=f3450e06fca4d631f836eb403725b4b1c88a74b857e832fb11148a48aa6d643e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
