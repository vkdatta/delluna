export const name="mood-heart";
export const id="dl_b7e51ae0b52af69e6f0d";
export const url=new URL("../icons/people/faces-emotions/mood-heart/mood-heart.svg?v=ce175d6138a66ff8094905475a34634edf24c67de026d31208491964931cd498",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
