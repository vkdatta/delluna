export const name="ladder-fill";
export const id="dl_2417d711d31a4e98b808";
export const url=new URL("../icons/tools-energy/hand-tools/ladder/ladder-fill.svg?v=1b3ef96cd8786aa800535259f14bbea7fb97a79b5df4079285f868e3de3c28b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
