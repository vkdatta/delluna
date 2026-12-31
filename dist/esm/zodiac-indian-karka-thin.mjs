export const name="zodiac-indian-karka-thin";
export const id="dl_5e9c80ca05a84c20ac82";
export const url=new URL("../icons/icons/zodiac-indian-karka/zodiac-indian-karka-thin.svg?v=581da706a840974d5474fe11a2d490990aa9d69de8b53d67278879228ef691a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
