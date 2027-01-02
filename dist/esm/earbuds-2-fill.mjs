export const name="earbuds-2-fill";
export const id="dl_c195e004ef2c37990a01";
export const url=new URL("../icons/media/audio-devices-volume/earbuds-2/earbuds-2-fill.svg?v=1078a21870df33efc0832ace1a757dd742ec20f35fb84e675591307d4e578d67",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
