export const formatStringIsoDateYYYY = (isoString: string) => {
    const date = new Date(isoString);
    const year = date.getFullYear();
    
    return `${year}`;
}