export const name="child-friendly";
export const id="dl_38ccd3a8a1eeeb60f422";
export const url=new URL("../icons/people/body-demographics/child-friendly/child-friendly.svg?v=99d8b734ef32a1261b1f05cf6124526d19bdc53fd8e8ba3bc5e9bd943658d4bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
