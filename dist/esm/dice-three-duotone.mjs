export const name="dice-three-duotone";
export const id="dl_4eb75f447f1b46529531";
export const url=new URL("../icons/leisure/games-toys/dice-three/dice-three-duotone.svg?v=b54f4d73960009291e71803dee97f21b2b1dc383845b8ab3ed5167fc879658c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
