// The product's cover = the image with the lowest display_order.
// Not "display_order === 1": numbers get gaps after images are deleted (e.g. 5, 6, 7, 8).
export function getCoverImage(images = []) {
    if (images.length === 0) return null;

    return images.reduce((lowest, image) =>
        image.display_order < lowest.display_order ? image : lowest
    );
}
