export const name="arrow-elbow-right-down-bold";
export const id="dl_d6928bd48ef740cfb604";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-down/arrow-elbow-right-down-bold.svg?v=20285520e9ff38a52ad509890142788607c999a35eb7f89f97682f521d9b07fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
