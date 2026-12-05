export const abg = new Image()
export function new_map(src){
    return new Promise((resolve, reject) => {
        const onLoad = () => {
            cleanup();
            resolve(abg);
        };
        const onError = () => {
            cleanup();
            reject(new Error(`Failed to load map: ${src}`));
        };
        const cleanup = () => {
            abg.removeEventListener("load", onLoad);
            abg.removeEventListener("error", onError);
        };

        abg.addEventListener("load", onLoad);
        abg.addEventListener("error", onError);
        abg.src = src;

        if (abg.complete) {
            if (abg.naturalWidth > 0) {
                onLoad();
            } else {
                onError();
            }
        }
    });
}
