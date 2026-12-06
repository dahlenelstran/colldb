export function roundImage(url: string | null | undefined): string { 

    if (!url) {
        return '';
    }

    const target = '/upload/q_auto/f_auto/';

    if (!url.includes(target)) {
        return url;
    }

    const parts = url.split(target);
    const newUrl = parts[0] + '/upload/c_fill,h_400,w_600/r_30/' + parts[1];
    console.log(newUrl);
    return newUrl;
}