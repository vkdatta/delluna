export const name="sleep-score-fill";
export const id="dl_98ef4e9d52de6a644308";
export const url=new URL("../icons/health-medical/fitness-wellness/sleep-score/sleep-score-fill.svg?v=9263e03222c9956e3deb008083b2dad7816b5078203f8b3145d8ed6ebe860ea2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
