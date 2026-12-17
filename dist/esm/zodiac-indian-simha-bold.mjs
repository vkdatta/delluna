export const name="zodiac-indian-simha-bold";
export const id="dl_9b46b2451150435b864d";
export const url=new URL("../icons/icons/zodiac-indian-simha/zodiac-indian-simha-bold.svg?v=6f92b5b7ce738b7698f1a28c623b64e54f6c39721f6e8345e5027c4523038b79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
