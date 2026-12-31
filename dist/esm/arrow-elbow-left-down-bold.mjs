export const name="arrow-elbow-left-down-bold";
export const id="dl_5684e0f5c0524fd0b2b8";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-down/arrow-elbow-left-down-bold.svg?v=31e5a1666a78ae2483e80c44a174473691b3776dc4baaebf1b2f98c8cbfe7af6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
