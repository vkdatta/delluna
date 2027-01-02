export const name="capture";
export const id="dl_c2897515df1f53a04a98";
export const url=new URL("../icons/ui/layout-panels/capture/capture.svg?v=dc710e4d9926354c894afb184e68467e58404125180b652c24f9c6f37855b6fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
