export const name="circles-four";
export const id="dl_8bc93d5cd185472b8413";
export const url=new URL("../icons/shapes/basic-shapes/circles-four/circles-four.svg?v=f090eb563b7cd379c4d92b8e9332d6614800f3c549d8fc2689a58a3c646fdc0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
