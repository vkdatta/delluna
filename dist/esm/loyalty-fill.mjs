export const name="loyalty-fill";
export const id="dl_e374f0789560aca8f024";
export const url=new URL("../icons/finance-commerce/shopping-retail/loyalty/loyalty-fill.svg?v=9315cfca4a11cc9bc244e6791774702ffa2fb38e95dacbdbc721a519d0c16ff7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
