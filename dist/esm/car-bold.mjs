export const name="car-bold";
export const id="dl_9a8c09b8ad114968ac69";
export const url=new URL("../icons/transport/cars-road/car/car-bold.svg?v=58b405313b85c418c26d73717926183271d6a7191dcf1a51a8be2ce3424d5407",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
