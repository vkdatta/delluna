export const name="zodiac-indian-vrishchika-bold";
export const id="dl_eb99559a7b564368a435";
export const url=new URL("../icons/icons/zodiac-indian-vrishchika/zodiac-indian-vrishchika-bold.svg?v=d23505010f70ab8ce7791d9be6f8e2239b9a07661d133ac2738d88ed6d408aed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
