export function capitalise(string) {
    return string
        .split('')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join('');
}

export function truncate(string, length) {
    if (string.length <= length) return string;
    return string.slice(0, length) + '...';
}

export function camelCase(string) {
    return string
        .toLowerCase()
        .split(/[\s_-]/)
        .map((word, index) => index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1))
        .join('');
}

export function reverse(string) {
    return string.split('').reverse().join('');
}

export function isPalindrome(string) {
    const cleaned = string.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === reverse(cleaned);
}