export const name="zodiac-indian-makara";
export const id="dl_13c88c604b784e0cb274";
export const url=new URL("../icons/icons/zodiac-indian-makara/zodiac-indian-makara.svg?v=561199391d540872d602937532db9e4d7856c3a45f6f8a1cfaa09b1053cffcf6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
