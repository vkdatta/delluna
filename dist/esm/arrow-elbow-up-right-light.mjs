export const name="arrow-elbow-up-right-light";
export const id="dl_1013cdff7ea2486d9837";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-right/arrow-elbow-up-right-light.svg?v=eb1f406a1d051f29f79dd21626096c4799a582f8a84a26a5c972967395edcfc4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
