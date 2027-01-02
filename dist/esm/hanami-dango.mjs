export const name="hanami-dango";
export const id="dl_4102a59a051558881790";
export const url=new URL("../icons/food-drink/food/hanami-dango/hanami-dango.svg?v=ce79700a3717a4c30d62c77219449b1cef5d7c53e38efc4d1b26988378159984",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
