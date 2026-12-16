import * as THREE from "three";

/**
 * Creates a centered rounded-rectangle THREE.Shape in the XY plane
 * suitable for beveled ExtrudeGeometry laptop shells and modules.
 */
export function createRoundedRectShape(
  width: number,
  height: number,
  radius: number,
): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  return shape;
}

export function createBeveledSlabGeometry(
  width: number,
  depth: number,
  thickness: number,
  cornerRadius: number,
  bevelSize = 0.012,
  bevelSegments = 2,
): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(
    width - bevelSize * 2,
    depth - bevelSize * 2,
    Math.max(0.01, cornerRadius - bevelSize),
  );
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.005, thickness - bevelSize * 2),
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments,
    curveSegments: 8,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}
