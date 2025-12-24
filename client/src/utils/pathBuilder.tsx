export function buildProfilePath(relativePath: string) {
    return `/profile/${relativePath.replace(/^\/+/, '')}`;
}