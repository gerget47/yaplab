function calcPerimeter(...coordinates) {
    let perimeter = 0;

    // Calculate distance between consecutive vertices
    for (let i = 0; i < coordinates.length - 2; i += 2) {
        const x1 = coordinates[i];
        const y1 = coordinates[i + 1];
        const x2 = coordinates[i + 2];
        const y2 = coordinates[i + 3];

        const distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        perimeter += distance;
    }

    // Add distance between the last and the first vertex to close the figure
    const xFirst = coordinates[0];
    const yFirst = coordinates[1];
    const xLast = coordinates[coordinates.length - 2];
    const yLast = coordinates[coordinates.length - 1];

    const distanceToFirst = Math.sqrt(Math.pow(xLast - xFirst, 2) + Math.pow(yLast - yFirst, 2));
    perimeter += distanceToFirst;

    return perimeter;
}

// Example usage:
console.log(calcPerimeter(0, 0, 3, 0, 3, 4, 0, 4)); // Output: 14