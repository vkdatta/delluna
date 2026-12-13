export const name="sync_saved_locally_off-fill";
export const id="dl_ca0ec4218e604530d9cb";
export const url=new URL("../icons/arrows/swap-sync/sync_saved_locally_off/sync_saved_locally_off-fill.svg?v=df1f8fff7ae81d37a78bbec368438f431fb2b8e3572ccbb89d1ac6f4e7cea7c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
