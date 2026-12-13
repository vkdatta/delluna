export const name="bug-beetle-thin";
export const id="dl_34f47cf858f143868c9c";
export const url=new URL("../icons/nature/animals-insects/bug-beetle/bug-beetle-thin.svg?v=4c3b0f936bad2b9782009d407d8c570bea218fa8b1a7803a4549f3292667f4dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
