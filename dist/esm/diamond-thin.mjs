export const name="diamond-thin";
export const id="dl_9720b8b47f1647c3be75";
export const url=new URL("../icons/symbols/ratings-favorites/diamond/diamond-thin.svg?v=b362dfa41d08f0fc0bc173839cb1e32423b9a789928a8c6e84ad1d06f2fbbb8c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
