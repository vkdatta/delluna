export const name="badge-cent";
export const id="dl_5275bdc8ac194e33abd9";
export const url=new URL("../icons/people/users-accounts/badge-cent/badge-cent.svg?v=02ed0d03c7f6f932deeb7826d0aa30b0f26449d877b2047e8dca8f768c330df3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
