export const name="cycle-fill";
export const id="dl_988af7c48076a0904925";
export const url=new URL("../icons/arrows/swap-sync/cycle/cycle-fill.svg?v=0631efc8db4d35f4461a92ca9a9b592a757d7cabacccf8e0a35bf6da59da4ca6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
