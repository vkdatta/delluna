export const name="sailing";
export const id="dl_cb0c741727341166f72d";
export const url=new URL("../icons/transport/air-sea/sailing/sailing.svg?v=3e2d0d4068d9632c7d13b7bb31e79250333688e0b9f6435c8664629c3838c018",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
