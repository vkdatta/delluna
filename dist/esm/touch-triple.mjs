export const name="touch-triple";
export const id="dl_2625c0d1f04b93182762";
export const url=new URL("../icons/mobile/gestures-sensors/touch-triple/touch-triple.svg?v=4e64e35f1b3e76f3cce69f9966a773bccbe89b15b8e0c85fbecb191419278b97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
