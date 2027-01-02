export const name="smiley-excited";
export const id="dl_482af2b6d4a37053c01c";
export const url=new URL("../icons/people/faces-emotions/smiley-excited/smiley-excited.svg?v=958b6cdafd0584bce90e33740257870e22290eabb41442401237634145f6536a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
