export const name="emoji-transportation-fill";
export const id="dl_de687e9599595116ba46";
export const url=new URL("../icons/people/faces-emotions/emoji-transportation/emoji-transportation-fill.svg?v=e44e962b3cb7814208c5ca7fd455202eda4f390455db5861e061c2e1167512e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
