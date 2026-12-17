export const name="butterfly";
export const id="dl_a3224e73f0474227b63e";
export const url=new URL("../icons/nature/animals-insects/butterfly/butterfly.svg?v=81bd1c97936a44d5c990dc8e44e431baddde642e5160360acda5038afe92b20a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
