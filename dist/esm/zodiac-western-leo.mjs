export const name="zodiac-western-leo";
export const id="dl_44cbdff2a3f4407391cb";
export const url=new URL("../icons/icons/zodiac-western-leo/zodiac-western-leo.svg?v=0ecf03a8ebd630159f5f93bcd89ddbb1d198342069e089f78d3f689718acbfb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
