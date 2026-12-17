export const name="hand-metal";
export const id="dl_4047baf432ff470e8648";
export const url=new URL("../icons/people/hands-gestures/hand-metal/hand-metal.svg?v=6161885ddd2d1cee6ea60e0cd9e64089638e4022a139ca2692bf36afde5f850b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
