export const name="local-activity";
export const id="dl_69552b3a765d67d36c48";
export const url=new URL("../icons/finance-commerce/shopping-retail/local-activity/local-activity.svg?v=86500cc97d0e75e36bbdf17ea5c2d89d9bccc588612f1f2f3926836c5af5553d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
