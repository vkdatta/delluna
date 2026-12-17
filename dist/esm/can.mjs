export const name="can";
export const id="dl_58a6a3e6f44b4c75b9eb";
export const url=new URL("../icons/food-drink/food/can/can.svg?v=e44ef37057992e2263fc4af7ee2c0d4ba4e91f9c4c6b8d4604126d103bb5f1af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
