export const name="smiley-dissatisfied";
export const id="dl_af1708e0680796348fb2";
export const url=new URL("../icons/people/faces-emotions/smiley-dissatisfied/smiley-dissatisfied.svg?v=b7081882f32a60a16a88e0c139b724c68903b687683a85eff3d884a35fc2ff39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
