export const name="egg-fried";
export const id="dl_5f42bf55c6ed45c78d85";
export const url=new URL("../icons/food-drink/food/egg-fried/egg-fried.svg?v=c558d29fa55e951be27ff813a3a2f85a3304e94df31d7639ff04158a996cb8cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
