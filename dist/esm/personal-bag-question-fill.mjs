export const name="personal-bag-question-fill";
export const id="dl_9d6292a7dfb871f229f5";
export const url=new URL("../icons/finance-commerce/shopping-retail/personal-bag-question/personal-bag-question-fill.svg?v=b96e4f49ef5f5b059ce863dda2a8128c577ee51e98c2f99d14c3a43276b02cee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
