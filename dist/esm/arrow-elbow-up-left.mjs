export const name="arrow-elbow-up-left";
export const id="dl_91ea48f1e1cf4ea1981c";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-left/arrow-elbow-up-left.svg?v=eee54a76f500b20dc7d7f077080d6f21a351674a28974086c408eef139daebea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
