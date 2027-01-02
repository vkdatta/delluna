export const name="body-fat-fill";
export const id="dl_6538d9ced5ccd72a0651";
export const url=new URL("../icons/people/body-demographics/body-fat/body-fat-fill.svg?v=77aae7bc7ab7091a4100c4bf2bbfe641c22e3f8a02a3ac17a12987cdcc0e33a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
