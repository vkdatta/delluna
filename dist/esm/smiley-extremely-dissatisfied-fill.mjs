export const name="smiley-extremely-dissatisfied-fill";
export const id="dl_07328a97966ff8cd1621";
export const url=new URL("../icons/people/faces-emotions/smiley-extremely-dissatisfied/smiley-extremely-dissatisfied-fill.svg?v=387b546ff95b71d1806c5f0e2b2cf4682db209866f3969de2cd3884196cdb817",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
