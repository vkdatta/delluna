export const name="hand-bones-fill";
export const id="dl_c45d68b7b560c29c511e";
export const url=new URL("../icons/people/hands-gestures/hand-bones/hand-bones-fill.svg?v=5ef80af869bd6e8e9ac65832493a932506af903b8afd540921a17eb38752251c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
