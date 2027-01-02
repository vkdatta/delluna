export const name="slide-library";
export const id="dl_8814b76e4b5cf6a0418a";
export const url=new URL("../icons/ui/windows-tabs/slide-library/slide-library.svg?v=dd366be1ca2de6298251f5b1b667782bce1eaf6b023c1d8ed6a44e3317dc2b61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
