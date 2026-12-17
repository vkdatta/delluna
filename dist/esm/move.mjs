export const name="move";
export const id="dl_a5eae5c30028142a7c28";
export const url=new URL("../icons/arrows/move-resize/move/move.svg?v=ee17823c7f10ab6211adecc3df5c7360df77d5571f58f815aba902be6c0c24c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
