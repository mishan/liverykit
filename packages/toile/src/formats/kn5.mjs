/**
 * Assetto Corsa's kn5, read by ac-kn5. Every judgement here — what is glass,
 * which cockpit a mesh is in — is ac-kn5's, made from the car's shader names
 * and node paths.
 */
import {
  parseKn5, parseKn5Buffer, SHEET_SPAN, additive, motionBlurOnly,
  vertex, triangles, meshesUsingTexture, axesFromWheels, axisHints,
  blends, alphaTest, discardsClear, isGlass, damageOnly, trustworthyDiffuse,
  detailLayer, baseNormal, motionBlurMesh, cockpitLod, placeOnSheet,
} from 'ac-kn5';

export const name = 'kn5';
export { parseKn5 as loadModel, parseKn5Buffer, SHEET_SPAN, additive, motionBlurOnly, vertex, triangles, axesFromWheels, axisHints, placeOnSheet };
export const meshesWearing = meshesUsingTexture;

export function materialTraits(model, materialId) {
  const mat = model.materials?.[materialId];
  return {
    glass: isGlass(mat?.shader),
    blends: blends(mat),
    alphaTest: alphaTest(mat),
    discardsClear: discardsClear(mat),
    damage: damageOnly(mat?.shader),
    // The texture in the paint slot, and whether the shader draws it as the
    // surface's color rather than mixing it in. ac-kn5 distrusts every
    // MultiMap diffuse, but the family is the everyday shader for rims,
    // grilles, lights and mechanicals, whose diffuse is the part's own color;
    // the one it is not is a bake under a detail layer, which `detail` draws.
    // Distrusting the rest drew the Volvo S40's rims and grille, and most of
    // the NSX GT3's mechanicals, a flat gray.
    diffuse: mat?.slots?.txDiffuse ?? null,
    trustworthy: trustworthyDiffuse(mat?.shader) || detailLayer(mat) === null,
    detail: detailLayer(mat),
    normalMap: baseNormal(mat),
  };
}

export const placeTraits = (mesh) => ({ blur: motionBlurMesh(mesh), lod: cockpitLod(mesh) });
