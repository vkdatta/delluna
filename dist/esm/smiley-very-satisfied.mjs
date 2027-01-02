export const name="smiley-very-satisfied";
export const id="dl_3d38457b3908cea9e321";
export const url=new URL("../icons/people/faces-emotions/smiley-very-satisfied/smiley-very-satisfied.svg?v=5c65b580c88ebb4e56db75f3bb593dc6487d425ca3d850740b3fba8b4c285ac9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
