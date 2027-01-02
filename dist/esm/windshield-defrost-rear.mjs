export const name="windshield-defrost-rear";
export const id="dl_5ab9719b7631f0150350";
export const url=new URL("../icons/transport/cars-road/windshield-defrost-rear/windshield-defrost-rear.svg?v=b84422d0433b112e4cbb049285d1bc0353e52eae3aba52649c15ad82e511d502",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
