export const name="zodiac-indian-karka";
export const id="dl_97db0bc193c940c79e19";
export const url=new URL("../icons/icons/zodiac-indian-karka/zodiac-indian-karka.svg?v=4c15f1b2a1bb4c29ca2896f0d39dda5947c908b76f9d58aae1feaebcc4152536",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
