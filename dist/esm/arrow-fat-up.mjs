export const name="arrow-fat-up";
export const id="dl_e9eb6810abe94fc4ab09";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-up/arrow-fat-up.svg?v=3cad9100936e2c8c4f6216420c4850f04281801c694c77939e8f79090a2f0333",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
