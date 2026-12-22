export const name="smiley-very-satisfied";
export const id="dl_3d38457b3908cea9e321";
export const url=new URL("../icons/people/faces-emotions/smiley-very-satisfied/smiley-very-satisfied.svg?v=f6afda6ee897fc93991fe721274d759f6dd1230c6e47e4b756c2bbc4c1c5b734",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
