export const name="faucet-fill";
export const id="dl_89b66c65a5ef58e96dcf";
export const url=new URL("../icons/smart-home/appliances-kitchen/faucet/faucet-fill.svg?v=ac8c082e888b7f71fe164c5ba3af330693a442e5361a275c3f5dfc1f66bee79b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
