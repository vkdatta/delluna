export const name="assured-workload";
export const id="dl_0500e8d61f3ac6b73294";
export const url=new URL("../icons/finance-commerce/money-currency/assured-workload/assured-workload.svg?v=105d34b93400c858857b50ba511b534150f18e011d8959f3d6afc9149e83fec6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
