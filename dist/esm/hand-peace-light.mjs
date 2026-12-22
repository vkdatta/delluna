export const name="hand-peace-light";
export const id="dl_fda5109a05654ecab69d";
export const url=new URL("../icons/people/hands-gestures/hand-peace/hand-peace-light.svg?v=d3956264c54d75f8996ebe5e42095d5d1afc0f9f84a154430f3cf7a8687c4fff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
