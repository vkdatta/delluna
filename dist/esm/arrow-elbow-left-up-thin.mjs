export const name="arrow-elbow-left-up-thin";
export const id="dl_12a3106582bd45e0893a";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-left-up/arrow-elbow-left-up-thin.svg?v=c860c4af1da9190111fda095d69c3e80f13208481401b7ba67b7c5adf1c465cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
