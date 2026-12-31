export const name="zodiac-indian-kumbha-thin";
export const id="dl_f074ef4e70fe4ca9af79";
export const url=new URL("../icons/icons/zodiac-indian-kumbha/zodiac-indian-kumbha-thin.svg?v=de79bcdc0ccb08ab3d1d260d0f79fa510b847919bc493af30df4cdae3629608b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
